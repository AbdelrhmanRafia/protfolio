const catchAsync = require("../utils/catchAsync");
const User = require("../models/userModel");
const AppError = require("../utils/appError");
const generateToken = require("../utils/generateToken");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const Email = require("../utils/email");
const otpify = require("otpify");
const createSendToken = (user, statusCode, req, res) => {
  const token = generateToken(user._id);
  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
    ),
    httpOnly: true,
    secure: req.secure || req.headers["x-forwarded-proto"] === "https",
  };
  res.cookie("jwt", token, cookieOptions);
  res.status(200).json({
    status: "success",
    token,
    data: user,
  });
};

// TODO you need to send email to welcome new users
exports.signup = catchAsync(async (req, res, next) => {
  const { name, email, password, passwordConfirm, bio } = req.body;
  const user = await User.create({
    name,
    email,
    password,
    passwordConfirm,
    bio,
  });

  if (!user) {
    return next(
      new AppError(
        "user is not created please enter your data again correctly",
        400,
      ),
    );
  }
  createSendToken(user, 201, req, res);
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if ((!email, !password)) {
    return next(new AppError("please provide email and password", 400));
  }
  const user = await User.findOne({ email });
  if (!user || !(await user.isPasswordCorrect(password, user.password))) {
    return next(new AppError("email or password is wrong", 401));
  }
  createSendToken(user, 200, req, res);
});

exports.protect = catchAsync(async (req, res, next) => {
  let token = req.headers.authorization || req.headers.Authorization;

  if (token && token.startsWith("Bearer")) {
    token = token.split(" ")[1];
  } else if (req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return next(new AppError("please logged in to access", 401));
  }

  const candidate = jwt.verify(token, process.env.JWT_SECRET_KEY);

  if (!candidate) {
    return next(new AppError("please login again to access jwt invalid", 401));
  }
  const user = await User.findById(candidate.id);

  if (!user) {
    return next(new AppError("user with this token no longer exist", 401));
  }

  if (!user.isUserChangePassword(candidate.iat)) {
    return next(
      new AppError("user change password please login to access", 401),
    );
  }
  console.log(candidate);
  req.user = user;
  next();
});

exports.forgotPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;
  if (!email) {
    return next(new AppError("please provide email", 400));
  }
  const user = await User.findOne(email);

  if (!user) {
    return next(new AppError("user not found with this email", 404));
  }
  const resetToken = await user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });
  // TODO  send reset token in email
});

exports.resetPassword = catchAsync(async (req, res, next) => {
  const { token } = req.params;
  if (token) {
    return next(new AppError("please provide resetToken", 400));
  }

  const resetToken = crypto.hash("sha256").update(token).digest("hex");

  const { password, passwordConfirm } = req.body;
  const user = await User.findOne({
    passwordResetToken: resetToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError("token not valid or expired", 400));
  }
  user.password = password;
  user.passwordConfirm = passwordConfirm;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  createSendToken(user, 200, req, res);
});

exports.updatePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, password, passwordConfirm } = req.body;
  const user = await User.findById(req.user._id).select("+password");

  if (!user) {
    return next(new AppError("user not found", 404));
  }
  if (!(await user.isPasswordCorrect(currentPassword, user.password))) {
    return next(new AppError("your current password is not correct", 400));
  }

  user.password = password;
  user.passwordConfirm = passwordConfirm;
  await user.save();

  createSendToken(user, 200, req, res);
});

exports.restrictTo = (...role) => {
  return (req, res, next) => {
    if (!role.includes(req.user.role)) {
      return next(
        new AppError("you don't have a permission to do this action", 400),
      );
    }
  };
};

exports.autoCreateOtp = async (req, res, next) => {
  console.log(req.user._id);

  const user = await User.findById(req.user._id);

  if (!user) {
    return next(
      new AppError(
        "user not found please login again to verify your account",
        400,
      ),
    );
  }
  const otp = await user.generateOTP();
  console.log(otp);
  try {
    const resetUrl = `http://localhost:3000/api/v1/participants/auto-accept/confirm/${otp}`;
    await new Email(user, otp, resetUrl).sendOtp();
    return res.status(200).json({
      status: "success",
      message: "OTP sent successfully",
    });
  } catch (error) {
    return res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.confirmAutoAccept = catchAsync(async (req, res, next) => {
  const { otp } = req.params;
  const user = await User.findById(req.user._id);

  if (!user) {
    return next(
      new AppError(
        "user not found please login again to verify your account",
        400,
      ),
    );
  }

  const hashedOTP = user.otp;
  const expiryTimestamp = user.otpExpires;
  const secretKey = process.env.OTP_SECRET;

  const isVerified = await otpify.verifyOTP(
    otp,
    hashedOTP,
    expiryTimestamp,
    secretKey,
  );
  if (!isVerified) {
    return next(
      new AppError("Invalid or expired OTP. Please request a new one.", 400),
    );
  }
  user.isVerified = true;
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    status: "success",
    message: "Account verified successfully",
  });
});
