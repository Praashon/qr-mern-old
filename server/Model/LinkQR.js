const mongoose = require("mongoose");

const linkQRSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User_data",
    required: true,
  },
  linkURL: {
    type: String,
    required: true,
  },
  qrCodeImage: {
    type: String,
    required: true,
  },
  qrColor: {
    type: String,
    default: "#000000",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  user_status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active",
  },
});
module.exports = mongoose.model("LinkQR_data", linkQRSchema);
