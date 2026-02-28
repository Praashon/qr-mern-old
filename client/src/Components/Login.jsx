import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const Login = () => {
  const navigateTo = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");

  const [Userdt, setUserdt] = useState({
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
      const logindt = await axios.post(
        "http://localhost:5000/userapi/loginUser",
        Userdt
      );
      if (logindt.data.token) {
        localStorage.setItem("token", logindt.data.token);
        navigateTo("/dashboard");
      } else {
        setErrorMsg(logindt.data.msg);
      }
      console.log(logindt);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (errorMsg) {
      toast(errorMsg, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "dark",
      });
    }
  }, [errorMsg]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Helmet>
        <title>Login | PrashonSite</title>
      </Helmet>
      <ToastContainer />
      <div className="bg-white shadow-md p-6 rounded-b-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-center cursor-default">
          Login
        </h2>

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
          Login
        </button>

        <p className="mt-3 text-center">
          Don't have an account?
          <br />
          <Link to={"/register"} className="text-orange-400 hover:underline">
            Register Here!
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
