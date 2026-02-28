require("dotenv").config();
const linkQRModel = require("../Model/LinkQR");

exports.addlinkQR = async (req, res) => {
  const linkURL = req.body.linkURL;
  const qrCodeImage = req.body.qrCodeImage;
  const qrColor = req.body.qrColor;
  const userId = req.user.userId;

  try {
    const newLinkQR = new linkQRModel({
      user: userId,
      linkURL: linkURL,
      qrCodeImage: qrCodeImage,
      qrColor: qrColor,
    });

    const savedLinkQR = await newLinkQR.save();
    res.json({ msg: "Link QR Code added successfully", data: savedLinkQR });
  } catch (error) {
    res.json({ error: error.message });
  }
};

exports.getUserLinkQRs = async (req, res) => {
  try {
    const userLinkQR = await linkQRModel.find({
      user: req.user.userId,
      user_status: "active",
    });
    res.json({ data: userLinkQR });
  } catch (error) {
    res.json({ error: error.message });
  }
};
