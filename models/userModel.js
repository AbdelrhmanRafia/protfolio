const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const crypto = require("crypto");
const otpify = require("otpify");
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "please provide your name"],
    unique: [true, "this name already exist enter other name "],
    maxLength: [24, "name length must "],
  },
  email: {
    type: String,
    required: [true, "please provide your email"],
    validate: {
      validator: validator.isEmail,
      message: "email is not valid",
    },
  },
  password: {
    type: String,
    required: [true, "please provide your password"],
    minLength: [8, "password character must be 8 or more"],
  },
  passwordConfirm: {
    type: String,
    required: [true, "please provide your password confirm"],
    minLength: [8, "password character must be 8 or more"],
    validate: {
      validator: function (val) {
        return this.password === val;
      },
      message: "password and password Confirm are not the same",
    },
  },
  role: {
    type: String,
    default: "user",
    enum: ["user", "admin", "manager"],
  },
  bio: {
    type: String,
  },
  socialLinks: {
    type: Object,
  },
  createAt: {
    type: Date,
    default: Date.now(),
  },
  passwordChangeAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  otp: String,
  otpExpires: Date,
  isVerified: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});
userSchema.pre("save", async function () {
  if (!this.isNew || !this.isModified("password")) return;

  try {
    this.password = await bcrypt.hash(this.password, 12);
    this.passwordConfirm = undefined;
  } catch (error) {
    throw new AppError(error.message, 400);
  }
});

userSchema.methods.isPasswordCorrect = async function (
  plainPassword,
  hashPassword,
) {
  return await bcrypt.compare(plainPassword, hashPassword);
};

userSchema.methods.isUserChangePassword = function (jwtCreateAt) {
  if (this.passwordChangeAt) {
    const passwordChangeAt = new Date(this.passwordChangeAt).getTime();
    console.log(passwordChangeAt, jwtCreateAt);

    return passwordChangeAt > jwtCreateAt;
  }
  return true;
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");
  this.passwordResetExpires = Date.now() + 1000 * 60 * 20;
  this.passwordResetToken = crypto
    .hash("sha256")
    .update(restToken)
    .digest("hex");
  return resetToken;
};

// const options = {
//   secretKey: "my-super-secret-key", // مفتاح سري لتشفير إضافي
//   length: 6, // طول الـ OTP (4-8 أرقام)
//   charset: "numeric", // 'numeric' أو 'alphanumeric'
//   expiryTime: 600, // صلاحية بالثواني (600 ثانية = 10 دقائق)
// };

// const { otp, hashedOTP, expiryTimestamp } = generateOTP(options);

// // التحقق مع المفتاح السري أيضاً
// const isValid = verifyOTP(
//   otp,
//   hashedOTP,
//   expiryTimestamp,
//   "my-super-secret-key",
// );

userSchema.methods.generateOTP = async function () {
  const { otp, hashedOTP } = await otpify.generateOTP({
    secretKey: process.env.OTP_SECRET,
    length: 6,
    charset: "numeric",
    expiryTime: 60 * 20,
  });
  this.otp = hashedOTP;
  this.otpExpires = Date.now() + 1000 * 60 * 20;
  await this.save({ validateBeforeSave: false });
  return otp;
};

const User = mongoose.model("User", userSchema);
module.exports = User;
