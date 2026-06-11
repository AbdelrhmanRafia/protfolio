const express = require("express");
const errorHandler = require("./controllers/errorController");
const authRouter = require("./routes/authRouter");
const projectRouter = require("./routes/projectRouter");
const participantsRouter = require("./routes/participantsRoute");
const contactRouter = require("./routes/contactRoute");

const AppError = require("./utils/appError");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.get("/", (req, res, next) => {
  res.json({
    status: "success",
  });
});

app.use("/api/v1/users", authRouter);
app.use("/api/v1/project", projectRouter);
app.use("/api/v1/participants", participantsRouter);
app.use("/api/v1/contact", contactRouter);

app.use((req, res, next) => {
  return next(new AppError(`this url not found ${req.url}`, 404));
});
app.use(errorHandler);
module.exports = app;
