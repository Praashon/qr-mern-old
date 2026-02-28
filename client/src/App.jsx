import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import { HelmetProvider } from "react-helmet-async";
import ProtectedRoute from "./Components/ProtectedRoute";
import LinkQR from "./Components/LinkQR";
import QRLinkEvery from "./Components/QRLinkEvery";
const App = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/linkqr" element={<LinkQR />} />
            <Route path="/showqr" element={<QRLinkEvery />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
