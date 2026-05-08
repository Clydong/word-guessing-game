import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

function Register() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const passwordsMatch = confirm.length === 0 || password === confirm;
  const isValid = email && password.length >= 6 && password === confirm;

  const register = async () => {
    if (!isValid) return;
    setError("");
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // Redirect or handle success here
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") register();
  };

  return (
    <div className="container">
      <h1>Create Account</h1>
      <p style={{ textAlign: "center", maxWidth: "100%" }}>
        Join the game and start earning points!
      </p>

      <hr className="divider" />

      {error && (
        <div className="field-error" role="alert" style={{ marginBottom: "16px" }}>
          <span aria-hidden="true">⚠</span> {error}
        </div>
      )}

      <div>
        <label htmlFor="reg-email">
          Email <span className="required">*</span>
        </label>
        <input
          id="reg-email"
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
        <label htmlFor="reg-password">
          Password <span className="required">*</span>
        </label>
        <input
          id="reg-password"
          type="password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-required="true"
        />
        <p className="field-hint">Minimum 6 characters.</p>
      </div>

      <div>
        <label htmlFor="reg-confirm">
          Confirm Password <span className="required">*</span>
        </label>
        <input
          id="reg-confirm"
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-required="true"
          aria-invalid={!passwordsMatch}
          style={{ borderColor: !passwordsMatch ? "var(--danger)" : undefined }}
        />
        {!passwordsMatch && (
          <p className="field-error">
            <span aria-hidden="true">⚠</span> Passwords do not match.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={register}
        disabled={loading || !isValid}
        aria-busy={loading}
      >
        {loading ? "Creating account…" : "Register"}
      </button>

      <p style={{ textAlign: "center", marginTop: "16px", maxWidth: "100%" }}>
        Already have an account?{" "}
        <a href="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>
          Login
        </a>
      </p>
    </div>
  );
}

export default Register;