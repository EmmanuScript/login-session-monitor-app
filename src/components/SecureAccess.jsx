import React, { useContext, useState } from "react";
import { AuthContext } from "./AuthProvider";
import { useNavigate } from "react-router-dom";
import "./SecureAccess.css";

const SecureAccess = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleEnable2FA = () => {
    setShowQRCode(true);
    // TODO: Generate actual 2FA secret and QR code
  };

  const handleVerify2FA = () => {
    if (verificationCode.length === 6) {
      setTwoFactorEnabled(true);
      setShowQRCode(false);
      setVerificationCode("");
      // TODO: Verify and enable 2FA
      console.log("2FA enabled with code:", verificationCode);
    }
  };

  const handleDisable2FA = () => {
    setTwoFactorEnabled(false);
    // TODO: Disable 2FA
    console.log("2FA disabled");
  };

  const securityChecks = [
    {
      id: 1,
      title: "Strong Password",
      description:
        "Password contains uppercase, lowercase, numbers, and symbols",
      status: "passed",
    },
    {
      id: 2,
      title: "Two-Factor Authentication",
      description: "Additional layer of security for your account",
      status: twoFactorEnabled ? "passed" : "warning",
    },
    {
      id: 3,
      title: "Recent Password Change",
      description: "Last changed 45 days ago",
      status: "passed",
    },
    {
      id: 4,
      title: "Login History Review",
      description: "Monitor suspicious login attempts",
      status: "passed",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Successful login",
      location: "New York, USA",
      ip: "192.168.1.1",
      timestamp: new Date().toISOString(),
      status: "success",
    },
    {
      id: 2,
      action: "Password changed",
      location: "New York, USA",
      ip: "192.168.1.1",
      timestamp: new Date(Date.now() - 3888000000).toISOString(),
      status: "info",
    },
    {
      id: 3,
      action: "Failed login attempt",
      location: "Unknown",
      ip: "10.0.0.1",
      timestamp: new Date(Date.now() - 7776000000).toISOString(),
      status: "warning",
    },
  ];

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + " at " + date.toLocaleTimeString();
  };

  return (
    <div className="secure-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-brand">
            <button onClick={() => navigate("/")} className="back-button">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
              </svg>
            </button>
            <span>MyApp</span>
          </div>
          <div className="nav-user">
            <div className="user-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <span className="username">{user?.username}</span>
            <button onClick={handleLogout} className="logout-button">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="secure-main">
        <div className="secure-header">
          <h1>Security & Access Control</h1>
          <p>Manage your account security and authentication settings</p>
        </div>

        <div className="secure-content">
          <div className="secure-card security-score">
            <h2>Security Score</h2>
            <div className="score-display">
              <div className="score-circle">
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" className="score-bg" />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    className="score-fill"
                    strokeDasharray="565"
                    strokeDashoffset={twoFactorEnabled ? "113" : "169"}
                  />
                </svg>
                <div className="score-value">
                  {twoFactorEnabled ? "90" : "75"}/100
                </div>
              </div>
              <p className="score-label">
                {twoFactorEnabled ? "Excellent" : "Good"}
              </p>
            </div>
          </div>

          <div className="secure-card">
            <h2>Security Checks</h2>
            <div className="checks-list">
              {securityChecks.map((check) => (
                <div key={check.id} className={`check-item ${check.status}`}>
                  <div className="check-icon">
                    {check.status === "passed" ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                      </svg>
                    )}
                  </div>
                  <div className="check-details">
                    <h3>{check.title}</h3>
                    <p>{check.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="secure-card">
            <h2>Two-Factor Authentication</h2>
            <p className="section-description">
              Add an extra layer of security to your account by requiring a
              verification code in addition to your password.
            </p>

            {!twoFactorEnabled && !showQRCode && (
              <button onClick={handleEnable2FA} className="enable-2fa-button">
                Enable Two-Factor Authentication
              </button>
            )}

            {showQRCode && (
              <div className="qr-setup">
                <div className="qr-code-placeholder">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                    <rect x="20" y="20" width="60" height="60" fill="#000" />
                    <rect x="120" y="20" width="60" height="60" fill="#000" />
                    <rect x="20" y="120" width="60" height="60" fill="#000" />
                    <rect x="40" y="40" width="20" height="20" fill="#fff" />
                    <rect x="140" y="40" width="20" height="20" fill="#fff" />
                    <rect x="40" y="140" width="20" height="20" fill="#fff" />
                  </svg>
                  <p>QR Code</p>
                </div>
                <div className="setup-instructions">
                  <h3>Setup Instructions</h3>
                  <ol>
                    <li>
                      Download an authenticator app (Google Authenticator,
                      Authy, etc.)
                    </li>
                    <li>Scan the QR code with your app</li>
                    <li>Enter the 6-digit verification code below</li>
                  </ol>
                  <div className="verification-input">
                    <input
                      type="text"
                      maxLength="6"
                      placeholder="000000"
                      value={verificationCode}
                      onChange={(e) =>
                        setVerificationCode(e.target.value.replace(/\D/g, ""))
                      }
                    />
                    <button
                      onClick={handleVerify2FA}
                      disabled={verificationCode.length !== 6}
                    >
                      Verify & Enable
                    </button>
                  </div>
                </div>
              </div>
            )}

            {twoFactorEnabled && (
              <div className="2fa-enabled">
                <div className="success-message">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>Two-factor authentication is enabled</span>
                </div>
                <button
                  onClick={handleDisable2FA}
                  className="disable-2fa-button"
                >
                  Disable 2FA
                </button>
              </div>
            )}
          </div>

          <div className="secure-card">
            <h2>Recent Security Activity</h2>
            <div className="activity-list">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className={`activity-item ${activity.status}`}
                >
                  <div className={`activity-status ${activity.status}`}></div>
                  <div className="activity-details">
                    <h3>{activity.action}</h3>
                    <p>
                      {activity.location} • {activity.ip}
                    </p>
                    <span className="activity-time">
                      {formatDate(activity.timestamp)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SecureAccess;
