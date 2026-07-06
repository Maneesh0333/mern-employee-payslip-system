import React from "react";
import { Navigate } from "react-router-dom";

const HaveToken = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace={true} />;
  }

  return children;
};

export default HaveToken;
