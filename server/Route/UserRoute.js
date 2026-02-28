const express = require("express"); 

const router = express.Router();

const {
  testuser,
  regUser,
  loginUser,
  logoutUser,
} = require("../Controller/UserController");
const userAuth = require("../Middleware/UserAuthentication");

router.get("/testuser", userAuth, testuser);
router.post("/regUser", regUser);
router.post("/loginUser", loginUser);
router.get("/logoutUser", userAuth, logoutUser);

module.exports = router;
