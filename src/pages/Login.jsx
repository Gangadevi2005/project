import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-intro">
        <h2>MyWebsite</h2>
        <div>
          <h1>Simple, reliable web experiences.</h1>
          <p>Log in to explore our site, learn about us and get in touch.</p>
        </div>
        <small>Secure login</small>
      </section>
      <section className="auth-side">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Welcome back</h2>
          <p className="muted">Login to continue</p>
          {error && <p className="error">{error}</p>}
          <label>Email</label>
          <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          <label>Password</label>
          <input name="password" type="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} minLength="6" required />
          <button className="primary-btn" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
          <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
        </form>
      </section>
    </main>
  );
}
