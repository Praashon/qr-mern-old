require("dotenv").config();
const userModel = require("../Model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const TokenBlacklist = require("../Model/TokenBlacklist");

exports.testuser = async (req, res) => {
  res.json({
    msg: "This is test user.",
  });
};

exports.regUser = async (req, res) => {
  const uname = req.body.uname;
  const uemail = req.body.uemail ? req.body.uemail.trim().toLowerCase() : "";
  const upass = await bcrypt.hash(req.body.upass, 12);

  try {
    const newUser = new userModel({
      userName: uname,
      userEmail: uemail,
      userPassword: upass,
    });

    const savedUser = await newUser.save();
    res.json({ msg: "User registered successfully", user: savedUser });
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  const uemail = req.body.uemail ? req.body.uemail.trim().toLowerCase() : "";
  const upass = req.body.upass;

  try {
    console.log("Login attempt for email:", uemail);
    const userLogin = await userModel.findOne({ userEmail: uemail });
    console.log("User found:", userLogin);
    if (!userLogin) {
      res.json({ msg: "User not found" });
    } else {
      const isMatch = await bcrypt.compare(upass, userLogin.userPassword);
      if (!isMatch) {
        res.json({ msg: "Invalid credentials" });
      } else {
        const token = jwt.sign(
          {
            userId: userLogin._id,
            userEmail: userLogin.userEmail,
          },
          process.env.JWT_USER_SECRET,
          { expiresIn: "1h" }
        );
        res.json({ msg: "Login successful", token: token });
      }
    }
    console.log(userLogin);
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.logoutUser = async (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  if (!token) {
    res.json({ msg: "No token provided" });
  }

  try {
    const tokenData = new TokenBlacklist({ token });
    const saveBlacklistToken = await tokenData.save();
    res.json(saveBlacklistToken);
  } catch (error) {
    res.json({ error: error.message });
  }
};
