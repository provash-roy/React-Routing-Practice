import React from "react";
import { Navigate } from "react-router-dom";
import Dashboard from "./Dashboard";

const Protected = () => {
  const isLoggedIn = false;
  return isLoggedIn ? <Dashboard></Dashboard> : <Navigate to="/"></Navigate>;
};

export default Protected;
