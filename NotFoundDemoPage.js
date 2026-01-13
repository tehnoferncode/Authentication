import React from "react";
import { Link } from "react-router-dom";
import "../styles2/authDemo.css";

export default function NotFoundDemoPage() {
  return (
    <div className="authWrap">
      <div className="authCard">
        <h2 className="authTitle">404</h2>
        <p className="authSub">Page not found.</p>
        <Link to="/demo-login">Go to Login</Link>
      </div>
    </div>
  );
}
