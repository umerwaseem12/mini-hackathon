import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { signupUser } from "../store/authSlice";

export const SIGNUP_ROUTE = "/signup";
export const LOGIN_ROUTE = "/login";

export default function Signup() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    if (!name.trim() || !trimmedEmail || !password.trim() || !confirmPassword.trim() || !role) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await dispatch(signupUser({ name, email: trimmedEmail, password, role })).unwrap();
      setError("");
      navigate("/dashboard");
    } catch (authError) {
      setError(authError || "Signup failed. Please try again.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Sign up to start using the dashboard.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            <span style={styles.labelText}>Full Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <span style={styles.labelText}>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <span style={styles.labelText}>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <span style={styles.labelText}>Confirm Password</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="••••••••"
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <span style={styles.labelText}>Role</span>
            <select value={role} onChange={(event) => setRole(event.target.value)} style={styles.input}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="branchManager">Branch Manager</option>
            </select>
          </label>

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account? <Link to={LOGIN_ROUTE} style={styles.link}>Log in</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    padding: "24px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    padding: "32px",
    borderRadius: "24px",
    background: "rgba(15, 23, 42, 0.95)",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.35)",
    color: "#f8fafc",
  },
  title: {
    margin: 0,
    fontSize: "2rem",
    fontWeight: 700,
  },
  subtitle: {
    margin: "12px 0 28px",
    color: "#cbd5e1",
    lineHeight: 1.6,
  },
  form: {
    display: "grid",
    gap: "18px",
  },
  label: {
    display: "grid",
    gap: "8px",
    fontSize: "0.95rem",
  },
  labelText: {
    color: "#e2e8f0",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#e2e8f0",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
  },
  error: {
    color: "#f87171",
    fontSize: "0.95rem",
    padding: "12px 14px",
    borderRadius: "12px",
    background: "rgba(248, 113, 113, 0.12)",
  },
  footerText: {
    marginTop: "22px",
    color: "#cbd5e1",
    fontSize: "0.95rem",
    textAlign: "center",
  },
  link: {
    color: "#3b82f6",
    textDecoration: "none",
    fontWeight: 700,
  },
};
