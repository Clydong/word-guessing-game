import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useState } from "react";

function Settings({ darkMode, setDarkMode }) {
  const [sound, setSound]           = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError]           = useState("");

  const logout = async () => {
    setError("");
    setLoggingOut(true);
    try {
      await signOut(auth);
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
      setLoggingOut(false);
    }
  };

  return (
    <div className="container">
      <h1>Settings</h1>
      <p style={{ textAlign: "center", maxWidth: "100%" }}>
        Customize your game experience.
      </p>

      <hr className="divider" />

      <div className="settings-box">
        <h3>Preferences</h3>

        {/* Dark Mode */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
          borderBottom: "1px solid var(--border)",
        }}>
          <div>
            <p style={{ margin: 0, fontWeight: 600 }}>Dark Mode</p>
            <p className="text-muted" style={{ margin: 0 }}>Switch to a darker color scheme</p>
          </div>
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-pressed={darkMode}
            style={{
              width: "auto",
              minWidth: "72px",
              padding: "8px 16px",
              background: darkMode ? "var(--accent)" : "var(--surface-2)",
              color: darkMode ? "var(--text-inverse)" : "var(--text-secondary)",
              border: "2px solid var(--border)",
              fontSize: "0.875rem",
            }}
          >
            {darkMode ? "On" : "Off"}
          </button>
        </div>

        {/* Sound */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
        }}>
          <div>
            <p style={{ margin: 0, fontWeight: 600 }}>Sound Effects</p>
            <p className="text-muted" style={{ margin: 0 }}>Play audio on correct guesses</p>
          </div>
          <button
            type="button"
            onClick={() => setSound((s) => !s)}
            aria-pressed={sound}
            style={{
              width: "auto",
              minWidth: "72px",
              padding: "8px 16px",
              background: sound ? "var(--accent)" : "var(--surface-2)",
              color: sound ? "var(--text-inverse)" : "var(--text-secondary)",
              border: "2px solid var(--border)",
              fontSize: "0.875rem",
            }}
          >
            {sound ? "On" : "Off"}
          </button>
        </div>
      </div>

      <hr className="divider" />

      {error && (
        <div className="field-error" role="alert" style={{ marginBottom: "16px" }}>
          <span aria-hidden="true">⚠</span> {error}
        </div>
      )}

      <button
        type="button"
        onClick={logout}
        disabled={loggingOut}
        aria-busy={loggingOut}
        className="btn-danger"
      >
        {loggingOut ? "Logging out…" : "Logout"}
      </button>
    </div>
  );
}

export default Settings;