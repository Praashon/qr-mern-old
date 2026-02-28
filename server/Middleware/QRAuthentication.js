require("dotenv").config();

const jwt = require("jsonwebtoken");

const qrAuthentication = (req, res, next) => {
  const header = req.header("Authorization");
  if (!header || !header.startsWith("Bearer ")) {
    res.json({ msg: "Missing Token or Invalid" });
  } else {
    const token = header.split(" ")[1];
    try {
      const verified = jwt.verify(token, process.env.JWT_USER_SECRET);
      req.user = verified;
      next();
    } catch (error) {
      res.json({ error: error.message });
    }
  }
};

module.exports = qrAuthentication;
