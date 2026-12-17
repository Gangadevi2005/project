import { useState } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../api";

export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", message: "" });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setNotice("");
    setError("");
    setLoading(true);
    try {
      const data = await apiRequest("/contact", {
        method: "POST",
        body: JSON.stringify(form)
      });
      setNotice(data.message);
      setForm({ ...form, message: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="contact-layout">
        <section className="contact-info">
          <h1>Contact Us</h1>
          <p className="page-lead">Have a question? Send us a message and we will reply soon.</p>
          <h3>Email</h3><p>hello@mywebsite.com</p>
          <h3>Phone</h3><p>+91 98765 43210</p>
        </section>
        <form className="contact-card" onSubmit={handleSubmit}>
          {notice && <p className="success">{notice}</p>}
          {error && <p className="error">{error}</p>}
          <label>Name</label>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <label>Email</label>
          <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          <label>Message</label>
          <textarea name="message" placeholder="Your message" rows="5" value={form.message} onChange={handleChange} required />
          <button className="primary-btn" disabled={loading}>{loading ? "Sending..." : "Send message"}</button>
        </form>
      </main>
    </>
  );
}
