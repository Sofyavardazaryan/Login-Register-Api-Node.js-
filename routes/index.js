const express = require("express");
const register = require("./register");
const login = require("./login");
const logout = require("./logout");
const router = express.Router();

router.use("/", register);
router.use("/", login);
router.use("/", logout);

module.exports.router = router;
