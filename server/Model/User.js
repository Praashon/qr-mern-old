const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  userEmail: {
    type: String,
    required: true,
    unique: true,
  },
  userPassword: {
    type: String,
    required: true,
  },
  userStatus: {
    type: String,
    enum: ["active", "inactive"],
    default: "active",
  },
  userCreatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User_data", userSchema);
