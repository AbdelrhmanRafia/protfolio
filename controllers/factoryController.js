const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const ApiFeatures = require("../utils/apiFeatures");
const Project = require("../models/projectModel");

exports.getAll = (Model, populate) => {
  return catchAsync(async (req, res, next) => {
    let features = new ApiFeatures(req.query, Project)
      .filter()
      .limitFields()
      .sort()
      .paginate();

    query = await features.query.populate(populate);
    res.status(200).json({
      status: "success",
      length: query.length,
      data: query,
    });
  });
};

exports.createOne = (Model, options) => {
  return catchAsync(async (req, res, next) => {
    const doc = await Model.create(req.body);

    if (!doc) {
      return new AppError(`This document no created try again`, 400);
    }

    res.status(200).json({
      status: "success",
      data: {
        doc,
      },
    });
  });
};
exports.getOne = (Model, options) => {
  return catchAsync(async (req, res, next) => {
    const doc = await Model.findById(req.params.id);

    if (!doc) {
      return next(new AppError(`document not found`, 404));
    }

    res.status(200).json({
      status: "success",
      data: {
        doc,
      },
    });
  });
};
exports.updateOne = (Model, options) => {
  return catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!doc) {
      return next(new AppError(`This document not found`, 404));
    }

    res.status(200).json({
      status: "success",
      data: {
        doc,
      },
    });
  });
};
exports.deleteOne = (Model, options) => {
  return catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);

    if (!doc) {
      return next(
        new AppError(`This document not found or deleted before`, 400),
      );
    }

    res.status(204).json({
      status: "success",
    });
  });
};
