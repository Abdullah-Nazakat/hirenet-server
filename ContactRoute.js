// const { Contact } = require("./ContactController");
// const router = require("express").Router();

// router.post("/contact", Contact);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { Contact } = require("./ContactController");

// ✅ Define the route
router.post("/contact", Contact);

module.exports = router;
