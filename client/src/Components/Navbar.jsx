import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import axios from "axios";

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const Navigate = useNavigate();
  const handleLogout = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await axios.get(
        "http://localhost:5000/userapi/logoutUser",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response);
      localStorage.removeItem("token");
      Navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="bg-amber-800 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to={"/dashboard"} className="text-white text-xl font-bold">
          Prashon-QR Generator
        </Link>

        <ul className="hidden md:flex space-x-6 text-white ">
          <li>
            <Link to={"/dashboard"} className="hover:text-gray-300">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to={"/linkqr"} className="hover:text-gray-300">
              Generate QR
            </Link>
          </li>
          <li>
            <Link to={"/showqr"} className="hover:text-gray-300">
              Show QR
            </Link>
          </li>
          <li>
            <button
              className="hover:text-gray-300 cursor-pointer"
              onClick={handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>

        <button
          className="text-white text-2xl md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isOpen && (
        <ul className="md-hidden bg-amber-800 text-white p-4 space-y-4 absolute left-0 w-full shadow-md">
          <li>
            <Link
              to={"/dashboard"}
              className="block py-2"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to={"/linkqr"}
              className="block py-2"
              onClick={() => setIsOpen(false)}
            >
              Generate QR
            </Link>
          </li>
          <li>
            <Link
              to={"/showqr"}
              className="block py-2"
              onClick={() => setIsOpen(false)}
            >
              Show QR
            </Link>
          </li>
          <li>
            <button
              className="hover:text-gray-300 cursor-pointer"
              onClick={handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
