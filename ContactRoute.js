const { Contact } = require("./ContactController");
const router = require("express").Router();

router.post("/contact", Contact);

module.exports = router;