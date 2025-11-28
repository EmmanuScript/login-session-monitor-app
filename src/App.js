import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/Login";
import HomePage from "./components/HomePage";
import UserProfile from "./components/UserProfile";
import SessionManagement from "./components/SessionManagement";
import SecureAccess from "./components/SecureAccess";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./components/AuthProvider";
import "./App.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/session-management"
              element={
                <ProtectedRoute>
                  <SessionManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/secure-access"
              element={
                <ProtectedRoute>
                  <SecureAccess />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
