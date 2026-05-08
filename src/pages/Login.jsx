import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const login = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Redirect or handle success here
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") login();
  };

  return (
    <div className="container">
      <h1>Login</h1>
      <p style={{ textAlign: "center", maxWidth: "100%" }}>
        Welcome back! Enter your credentials to continue.
      </p>

      <hr className="divider" />

      {error && (
        <div
          className="field-error"
          role="alert"
          style={{ marginBottom: "16px", fontSize: "0.9rem" }}
        >
          <span aria-hidden="true">⚠</span> {error}
        </div>
      )}

      <div>
        <label htmlFor="login-email">
          Email <span className="required">*</span>
        </label>
        <input
          id="login-email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="login-password">
          Password <span className="required">*</span>
        </label>
        <input
          id="login-password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-required="true"
        />
      </div>

      <button
        type="button"
        onClick={login}
        disabled={loading || !email || !password}
        aria-busy={loading}
      >
        {loading ? "Logging in…" : "Login"}
      </button>

      <p style={{ textAlign: "center", marginTop: "16px", maxWidth: "100%" }}>
        Don't have an account?{" "}
        <a href="/register" style={{ color: "var(--accent)", fontWeight: 600 }}>
          Register
        </a>
      </p>
    </div>
  );
}

export default Login;