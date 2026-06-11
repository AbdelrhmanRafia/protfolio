const Contact = require("../models/contactModel");
const catchAsync = require("../utils/catchAsync");
const factory = require("./factoryController");

exports.createContact = factory.createOne(Contact);
exports.getAllContacts = factory.getAll(Contact);
exports.getContact = factory.getOne(Contact);
exports.updateContact = factory.updateOne(Contact);
exports.deleteContact = factory.deleteOne(Contact);
module.exports = {
  createContact,
  getAllContacts,
  getContact,
  updateContact,
  deleteContact,
};
