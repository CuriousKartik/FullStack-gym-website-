import { useReveal } from "../hooks/useReveal";
import { useCounter } from "../hooks/useCounter";

function Counter({ target, suffix }) {
  const [ref, count] = useCounter(target);
  return (
    <div ref={ref}>
      <span className="counter">{count}</span>
      {suffix}
    </div>
  );
}

export default function Stats() {
  const [ref, active] = useReveal();

  return (
    <section id="stats" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Our Strength</h2>
      <div className="stats-box">
        <Counter target={500} suffix="+ Members" />
        <Counter target={120} suffix=" Machines" />
        <Counter target={2} suffix=" Trainers" />
      </div>
    </section>
  );
}
