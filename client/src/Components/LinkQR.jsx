import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { QRCodeCanvas } from "qrcode.react";
import axios from "axios";

const LinkQR = () => {
  const [qrLink, setQrLink] = useState("");
  const [qrColor, setQrColor] = useState("#000000");

  const qRef = React.useRef();

  const downloadQR = () => {
    const canvas = qRef.current.querySelector("canvas");
    const url = canvas.toDataURL("image/png");
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "qr_code.png";
    anchor.click();
  };

  const saveQR = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await axios.post(
        "http://localhost:5000/qrapi/addlinkQR",
        {
          linkURL: qrLink,
          qrColor: qrColor,
          qrCodeImage: qRef.current
            .querySelector("canvas")
            .toDataURL("image/png"),
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-5">
      <Helmet>
        <title>QR Generator | PrashonSite</title>
      </Helmet>

      <h1 className="text-2xl font-bold mb-4">Generate URL QR</h1>

      <input
        type="text"
        placeholder="Enter the URL here"
        className="mb-2 p-2 border rounded w-80"
        onChange={(e) => {
          setQrLink(e.target.value);
        }}
      />

      <input
        type="color"
        className="mb-4 p-2 h-12 w-20"
        value={qrColor}
        onChange={(e) => {
          setQrColor(e.target.value);
        }}
      />

      <div ref={qRef} className="bg-white p-3 rounded-lg shadow-lg">
        <QRCodeCanvas
          value={qrLink}
          size={300}
          fgColor={qrColor}
          includeMargin={true}
        />
      </div>

      <div className="mt-4 w-70 flex justify-between gap-9">
        <button
          className="px-4 py-2 rounded border bg-cyan-700 text-white hover:bg-green-800 transition cursor-pointer"
          onClick={saveQR}
        >
          Save QR
        </button>

        <button
          className="px-4 py-2 rounded border bg-orange-400 text-white hover:bg-orange-800 transition cursor-pointer"
          onClick={downloadQR}
        >
          Download
        </button>
      </div>
    </div>
  );
};

export default LinkQR;
