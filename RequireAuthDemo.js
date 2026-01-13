import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthDemo } from "../auth2/AuthContextDemo";

export default function RequireAuthDemo({ children }) {
  const { isAuth } = useAuthDemo();
  const location = useLocation();

  if (!isAuth) {
    return <Navigate to="/demo-login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
