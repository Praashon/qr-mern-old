import React from "react";
import { Helmet } from "react-helmet-async";

const Dashboard = () => {
  return (
    <div>
      <Helmet>
        <title>Dashboard | PrashonSite</title>
      </Helmet>
      <h1 className="text-3xl font-bold underline">Welcome to the Dashboard</h1>
    </div>
  );
};

export default Dashboard;
