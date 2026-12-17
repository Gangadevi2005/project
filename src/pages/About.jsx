import Navbar from "../components/Navbar";

const values = [
  ["1", "Our Mission", "Deliver clean, user-friendly products that solve real problems."],
  ["2", "Our Vision", "To be a trusted name in modern web development."],
  ["3", "Our Values", "Quality, honesty and continuous learning."],
];

export default function About() {
  return (
    <>
      <Navbar />
      <main className="content-page">
        <h1>About Us</h1>
        <p className="page-lead">We are a small team passionate about building useful web applications. Our<br className="desktop-break" />
         goal is to make technology simple and accessible for everyone.</p>
        <section className="features about-features">
          {values.map(([number, title, description]) => (
            <article className="feature-card" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
