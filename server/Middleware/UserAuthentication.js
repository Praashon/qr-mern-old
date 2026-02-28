require("dotenv").config();

const jwt = require("jsonwebtoken");
const TokenBlacklist = require("../Model/TokenBlacklist");

const userAuthentication = async (req, res, next) => {
  const header = req.header("Authorization");
  if (!header || !header.startsWith("Bearer ")) {
    res.json({ msg: "Missing Token or Invalid" });
  } else {
    const token = header.split(" ")[1];

    const isBlacklisted = await TokenBlacklist.findOne({ token });
    if (isBlacklisted) {
      return res.json({ msg: "Token Not Valid!" });
    }

    try {
      const verified = jwt.verify(token, process.env.JWT_USER_SECRET);
      req.user = verified;
      next();
    } catch (error) {
      res.json({ error: error.message });
    }
  }
};

module.exports = userAuthentication;
