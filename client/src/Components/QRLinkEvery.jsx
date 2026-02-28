import axios from "axios";
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "./Navbar";

const QRLinkEvery = () => {
  const [QRLinks, setQRLinks] = React.useState([]);
  const [loadingMessage, setLoadingMessage] = React.useState(true);

  const fetchQRLinks = async () => {
    try {
      const Usertoken = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/qrapi/getUserLinkQRs",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Usertoken}`,
          },
        }
      );

      setQRLinks(response.data.data);
      setLoadingMessage(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchQRLinks();
  }, []);

  if (loadingMessage) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Helmet>
        <title>QR Links | PrashonSite</title>
      </Helmet>
      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-center text-#ff6347-800 mb-6">
          QR Links
        </h2>
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="py-3 px-6 text-left">QR Links</th>
              <th className="py-3 px-6 text-left">QR Color</th>
              <th className="py-3 px-6 text-left">QR Status</th>
            </tr>
          </thead>

          <tbody>
            {QRLinks.map((qr, index) => (
              <tr key={qr._id || index} className="border-b hover:bg-gray-100">
                <td className="py-3 px-6">{qr.linkURL}</td>
                <td className="py-3 px-6">{qr.qrColor}</td>
                <td className="py-3 px-6">{qr.user_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default QRLinkEvery;
