const express = require("express");
const authController = require("../controllers/authController");
const router = express.Router();

router.post("/signin", authController.login);
router.post("/signup", authController.signup);
// router.post("/logout");

// router.get("/password-forgot");
// router.post("/password-reset");
module.exports = router;
