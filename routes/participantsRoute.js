const express = require("express");
const authController = require("../controllers/authController");
const router = express.Router();

router.post(
  "/auto-accept/request-opt",
  authController.protect,
  authController.autoCreateOtp,
);
router.post(
  "/auto-accept/confirm/:otp",
  authController.protect,
  authController.confirmAutoAccept,
);
module.exports = router;
