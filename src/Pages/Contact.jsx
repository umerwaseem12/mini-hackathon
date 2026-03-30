import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div style={styles.page}>
      <section style={styles.card}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Contact Us</h1>
            <p style={styles.subtitle}>
              Send your message and we will respond as soon as possible. Fill out the form below with your details.
            </p>
          </div>
          <Link to="/login" style={styles.linkButton}>
            Back to Login
          </Link>
        </div>

        {submitted && <div style={styles.success}>Thank you! Your message has been submitted.</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              style={styles.input}
              required
            />
          </label>

          <label style={styles.label}>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              style={styles.input}
              required
            />
          </label>

          <label style={styles.label}>
            Phone
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+92 300 1234567"
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            Subject
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What is your message about?"
              style={styles.input}
              required
            />
          </label>

          <label style={styles.label}>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              style={styles.textarea}
              rows={6}
              required
            />
          </label>

          <button type="submit" style={styles.submitButton}>
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "24px",
    background: "#f3f6fb",
    color: "#0f172a",
  },
  card: {
    maxWidth: "920px",
    margin: "0 auto",
    padding: "32px",
    background: "#ffffff",
    borderRadius: "24px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.06)",
    border: "1px solid #e2e8f0",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: "24px",
    alignItems: "flex-start",
    flexWrap: "wrap",
    marginBottom: "28px",
  },
  title: {
    margin: 0,
    fontSize: "2.5rem",
    color: "#eff6ff",
  },
  subtitle: {
    margin: "12px 0 0",
    maxWidth: "680px",
    color: "#cbd5e1",
    lineHeight: 1.8,
  },
  linkButton: {
    padding: "14px 22px",
    borderRadius: "14px",
    background: "rgba(59, 130, 246, 0.95)",
    color: "white",
    textDecoration: "none",
    fontWeight: 700,
    boxShadow: "0 16px 32px rgba(59, 130, 246, 0.22)",
  },
  success: {
    marginBottom: "24px",
    padding: "16px 20px",
    borderRadius: "18px",
    background: "rgba(34, 197, 94, 0.18)",
    border: "1px solid rgba(34, 197, 94, 0.3)",
    color: "#d1fae5",
  },
  form: {
    display: "grid",
    gap: "18px",
  },
  label: {
    display: "grid",
    gap: "10px",
    color: "#e2e8f0",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    padding: "16px 18px",
    borderRadius: "16px",
    border: "1px solid rgba(148, 163, 184, 0.25)",
    background: "rgba(15, 23, 42, 0.9)",
    color: "#f8fafc",
    outline: "none",
    boxShadow: "0 0 18px rgba(59, 130, 246, 0.08)",
  },
  textarea: {
    width: "100%",
    padding: "16px 18px",
    borderRadius: "16px",
    border: "1px solid rgba(148, 163, 184, 0.25)",
    background: "rgba(15, 23, 42, 0.9)",
    color: "#f8fafc",
    outline: "none",
    boxShadow: "0 0 18px rgba(59, 130, 246, 0.08)",
    resize: "vertical",
  },
  submitButton: {
    marginTop: "10px",
    padding: "16px 22px",
    borderRadius: "18px",
    border: "none",
    background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
    color: "white",
    cursor: "pointer",
    fontWeight: 700,
    boxShadow: "0 20px 40px rgba(56, 189, 248, 0.25)",
  },
};
