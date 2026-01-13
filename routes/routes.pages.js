const express = require("express");
const { loginPage, registerPage, dashboardPage } = require("../controller/page");

const router = express.Router();

router.get("/", loginPage);
router.get("/register", registerPage);
router.get("/dashboard", dashboardPage);

module.exports = router;
