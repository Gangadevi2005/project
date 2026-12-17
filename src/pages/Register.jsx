import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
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
          <h1>Create your account.</h1>
          <p>Join us to explore simple, reliable web experiences.</p>
        </div>
        <small>Secure registration</small>
      </section>
      <section className="auth-side">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Create account</h2>
          <p className="muted">Enter your details to get started</p>
          {error && <p className="error">{error}</p>}
          <label>Name</label>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <label>Email</label>
          <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          <label>Password</label>
          <input name="password" type="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} minLength="6" required />
          <button className="primary-btn" disabled={loading}>{loading ? "Creating..." : "Create account"}</button>
          <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
        </form>
      </section>
    </main>
  );
}
