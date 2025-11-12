const { Signup, Login, Me, Logout } = require("./AuthController");
const router = require("express").Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.get("/me", Me);
router.post("/logout", Logout);

module.exports = router;