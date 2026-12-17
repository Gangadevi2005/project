import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <h1>Hello, {user?.name || "there"}</h1>
          <p>Welcome to our website. We build simple, reliable and beautiful<br className="desktop-break" /> web experiences.</p>
          <Link className="primary-link" to="/contact">Get in touch</Link>
        </section>
        <section className="features">
          <article className="feature-card"><span>ϟ</span><h3>Fast</h3><p>Built with React and Vite for quick load times.</p></article>
          <article className="feature-card"><span>♙</span><h3>Secure</h3><p>Token-based login keeps your data protected.</p></article>
          <article className="feature-card"><span>▯</span><h3>Responsive</h3><p>Looks great on mobile, tablet and desktop.</p></article>
        </section>
      </main>
      <footer className="cta-footer"><h2>Have a question?</h2><p>Send us a message and we will reply soon.</p></footer>
    </>
  );
}
