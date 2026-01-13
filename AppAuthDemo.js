import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthDemoProvider } from "./auth2/AuthContextDemo";
import RequireAuthDemo from "./guards2/RequireAuthDemo";

import LoginDemoPage from "./pages2/LoginDemoPage";
import HomeDemoPage from "./pages2/HomeDemoPage";
import NotFoundDemoPage from "./pages2/NotFoundDemoPage";

export default function AppAuthDemo() {
  return (
    <AuthDemoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/demo-login" replace />} />
          <Route path="/demo-login" element={<LoginDemoPage />} />

          <Route
            path="/demo-home"
            element={
              <RequireAuthDemo>
                <HomeDemoPage />
              </RequireAuthDemo>
            }
          />

          <Route path="*" element={<NotFoundDemoPage />} />
        </Routes>
      </BrowserRouter>
    </AuthDemoProvider>
  );
}
