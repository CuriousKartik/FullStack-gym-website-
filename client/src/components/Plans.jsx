import { useReveal } from "../hooks/useReveal";

export default function Plans() {
  const [ref, active] = useReveal();

  return (
    <section id="plans" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Membership Plans</h2>
      <div className="cards">
        <div className="card">
          <h3>Self-trained</h3>
          <p>I work out independently</p>
          <a href="#">
            <button className="plan-btn">1500</button>
          </a>
        </div>
        <div className="card premium">
          <h3>With Personal Trainer</h3>
          <p>I do need a Trainer </p>
          <a href="#">
            <button className="plan-btn premium-btn">5000</button>
          </a>
        </div>
      </div>
    </section>
  );
}
