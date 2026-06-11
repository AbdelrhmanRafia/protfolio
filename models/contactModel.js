const mongoose = require("mongoose");
const validator = require("validator");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide your name"],
    minLength: [3, "Name must be at least 3 characters long"],
    maxLength: [50, "Name must be less than 50 characters long"],
  },
  email: {
    type: String,
    required: [true, "Please provide your email"],
    unique: true,
    validate: [validator.isEmail, "Please provide a valid email"],
  },
  subject: {
    type: String,
    required: [true, "Please provide a subject"],
    minLength: [3, "Name must be at least 3 characters long"],
    maxLength: [100, "Name must be less than 100 characters long"],
  },
  message: {
    type: String,
    required: [true, "Please provide your message"],
    minLength: [3, "Name must be at least 3 characters long"],
    maxLength: [1000, "Name must be less than 1000 characters long"],
  },
});

const Contact = mongoose.model("Contact", contactSchema);
module.exports = Contact;
