import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthDemo } from "../auth2/AuthContextDemo";
import "../styles2/authDemo.css";

export default function LoginDemoPage() {
  const { login, isAuth } = useAuthDemo();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/demo-home";

  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    if (!email.trim()) return setErr("Email is required.");
    if (!password.trim()) return setErr("Password is required.");

    setLoading(true);
    const res = await login({ email, password });
    setLoading(false);

    if (!res.ok) return setErr(res.message);
    navigate(from, { replace: true });
  };

  if (isAuth) {
    navigate("/demo-home", { replace: true });
  }

  return (
    <div className="authWrap">
      <div className="authCard">
        <h2 className="authTitle">🔑 Login (Auth Context Demo)</h2>
        <p className="authSub">
          Use demo credentials below. This is Phase-A (static/mock login).
        </p>

        <div className="demoBox">
          <div><b>Admin:</b> admin@demo.com / 123456</div>
          <div><b>Seller:</b> seller@demo.com / 123456</div>
          <div><b>User:</b> user@demo.com / 123456</div>
        </div>

        {err && <div className="authErr">{err}</div>}

        <form onSubmit={onSubmit} className="authForm">
          <label className="authLabel">Email</label>
          <input
            className="authInput"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@demo.com"
            type="email"
          />

          <label className="authLabel">Password</label>
          <input
            className="authInput"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="123456"
            type="password"
          />

          <button className="authBtn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
