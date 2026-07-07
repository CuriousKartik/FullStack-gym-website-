import { useReveal } from "../hooks/useReveal";

export default function Developer() {
  const [ref, active] = useReveal();

  return (
    <section id="developer" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Website Crafted By</h2>
      <div className="developer-card">
        <div className="developer-image">
          <img src="/assets/images/linkedin.jpg" alt="Kartik LinkedIn" />
        </div>
        <div className="developer-content">
          <h3>Kartik</h3>
          <p>
            Web Developer | AI Builder | Problem Solver. Passionate about building premium digital
            experiences, AI products, and impactful tech solutions.
          </p>
          <a href="https://www.linkedin.com/in/kartik-gupta-ab68a2367/" target="_blank" rel="noreferrer">
            <button className="linkedin-btn">Connect on LinkedIn</button>
          </a>
        </div>
      </div>
    </section>
  );
}
