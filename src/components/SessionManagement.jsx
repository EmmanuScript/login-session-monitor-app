import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "./AuthProvider";
import { useNavigate } from "react-router-dom";
import "./SessionManagement.css";

const SessionManagement = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [autoLogout, setAutoLogout] = useState(true);

  useEffect(() => {
    // Simulate loading session data
    const mockSessions = [
      {
        id: 1,
        device: "Chrome on Windows",
        location: "New York, USA",
        ip: "192.168.1.1",
        lastActive: new Date().toISOString(),
        current: true,
      },
      {
        id: 2,
        device: "Firefox on MacOS",
        location: "San Francisco, USA",
        ip: "192.168.1.2",
        lastActive: new Date(Date.now() - 86400000).toISOString(),
        current: false,
      },
      {
        id: 3,
        device: "Safari on iOS",
        location: "Los Angeles, USA",
        ip: "192.168.1.3",
        lastActive: new Date(Date.now() - 172800000).toISOString(),
        current: false,
      },
    ];
    setSessions(mockSessions);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleRevokeSession = (sessionId) => {
    setSessions(sessions.filter((s) => s.id !== sessionId));
    // TODO: Implement actual session revocation
    console.log("Revoking session:", sessionId);
  };

  const handleRevokeAll = () => {
    // Keep only current session
    setSessions(sessions.filter((s) => s.current));
    // TODO: Implement actual bulk revocation
    console.log("Revoking all other sessions");
  };

  const handleTimeoutChange = (e) => {
    setSessionTimeout(parseInt(e.target.value));
    // TODO: Update session timeout setting
  };

  const getTimeSince = (isoString) => {
    const now = Date.now();
    const then = new Date(isoString).getTime();
    const diff = now - then;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);

    if (hours > 24) {
      return `${Math.floor(hours / 24)} days ago`;
    } else if (hours > 0) {
      return `${hours} hours ago`;
    } else if (minutes > 0) {
      return `${minutes} minutes ago`;
    }
    return "Just now";
  };

  return (
    <div className="session-container">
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

      <main className="session-main">
        <div className="session-header">
          <h1>Session Management</h1>
          <p>Manage your active sessions and security settings</p>
        </div>

        <div className="session-content">
          <div className="session-card">
            <div className="card-header">
              <h2>Active Sessions</h2>
              <button onClick={handleRevokeAll} className="revoke-all-button">
                Revoke All Other Sessions
              </button>
            </div>

            <div className="sessions-list">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className={`session-item ${session.current ? "current" : ""}`}
                >
                  <div className="session-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z" />
                    </svg>
                  </div>
                  <div className="session-details">
                    <div className="session-device">
                      {session.device}
                      {session.current && (
                        <span className="current-badge">Current</span>
                      )}
                    </div>
                    <div className="session-info">
                      <span>{session.location}</span>
                      <span>•</span>
                      <span>{session.ip}</span>
                    </div>
                    <div className="session-time">
                      Last active: {getTimeSince(session.lastActive)}
                    </div>
                  </div>
                  {!session.current && (
                    <button
                      onClick={() => handleRevokeSession(session.id)}
                      className="revoke-button"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="session-card">
            <h2>Session Settings</h2>

            <div className="settings-section">
              <div className="setting-item">
                <div className="setting-info">
                  <label>Session Timeout</label>
                  <p>Automatically log out after period of inactivity</p>
                </div>
                <select
                  value={sessionTimeout}
                  onChange={handleTimeoutChange}
                  className="timeout-select"
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={60}>1 hour</option>
                  <option value={120}>2 hours</option>
                  <option value={0}>Never</option>
                </select>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <label>Auto Logout on Browser Close</label>
                  <p>End session when browser is closed</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={autoLogout}
                    onChange={(e) => setAutoLogout(e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="session-card security-tips">
            <h2>Security Tips</h2>
            <ul>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                Revoke sessions from unknown devices or locations
              </li>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                Use a strong, unique password for your account
              </li>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                Always log out from shared or public computers
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SessionManagement;
