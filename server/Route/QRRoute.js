const express = require("express");

const router = express.Router();

const { addlinkQR, getUserLinkQRs } = require("../Controller/QRController");
const qrAuth = require("../Middleware/QRAuthentication");

router.post("/addlinkQR", qrAuth, addlinkQR);
router.get("/getUserLinkQRs", qrAuth, getUserLinkQRs);

module.exports = router;
