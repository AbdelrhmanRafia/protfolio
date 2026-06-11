const sendErrorDev = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    stack: err.stack,
    error: err,
  });
};
const sendErrorProd = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
};
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";
  console.log("error===> ", err);

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, res);
  }
  let error = { ...err };
  error.message = err.message;

  sendErrorProd(error, res);
};

module.exports = errorHandler;
