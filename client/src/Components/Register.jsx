import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Helmet } from "react-helmet-async";

const Register = () => {
  const [Userdt, setUserdt] = useState({
    uname: "",
    uemail: "",
    upass: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserdt({ ...Userdt, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/userapi/regUser",
        Userdt
      );
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Helmet>
        <title>Register | PrashonSite</title>
      </Helmet>
      <div className="bg-white shadow-md p-6 rounded-b-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-center cursor-default">
          Registration
        </h2>

        <input
          type="text"
          name="uname"
          placeholder="Enter Username"
          required
          className="w-full p-2 border rounded mb-3"
          onChange={handleInputChange}
        />
        <input
          type="email"
          name="uemail"
          placeholder="Enter Email"
          required
          className="w-full p-2 border rounded mb-3"
          onChange={handleInputChange}
        />
        <input
          type="password"
          name="upass"
          placeholder="Enter Password"
          required
          className="w-full p-2 border rounded mb-4"
          onChange={handleInputChange}
        />

        <button
          className="w-full bg-orange-500 text-white font-bold p-2 rounded hover:bg-orange-600 transition duration-300 cursor-pointer"
          onClick={handleFormSubmit}
        >
          Register
        </button>

        <p className="mt-3 text-center">
          Already have an account?
          <br />
          <Link to={"/login"} className="text-orange-400 hover:underline ml-1">
            Login Here!
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
