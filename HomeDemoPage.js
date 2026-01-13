import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuthDemo } from "../auth2/AuthContextDemo";
import "../styles2/authDemo.css";

export default function HomeDemoPage() {
  const { user, logout } = useAuthDemo();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/demo-login", { replace: true });
  };

  return (
    <div className="authWrap">
      <div className="authCard">
        <h2 className="authTitle">✅ Protected Page</h2>
        <p className="authSub">
          You can see this page because you are authenticated.
        </p>

        <div className="profileCard">
          <div className="avatar">👤</div>
          <div>
            <div className="pName">{user?.name}</div>
            <div className="pMeta">{user?.email}</div>
            <div className="pRole">Role: {user?.role}</div>
          </div>
        </div>

        <button className="authBtn danger" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
