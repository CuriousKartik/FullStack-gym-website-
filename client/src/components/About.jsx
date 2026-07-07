import { useReveal } from "../hooks/useReveal";

export default function About() {
  const [ref, active] = useReveal();

  return (
    <section id="about" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>About Us</h2>
      <p>
        At Faran Fitness Zone, we believe fitness is not just about building muscles — it's about
        building discipline, confidence, and a stronger lifestyle. Our gym is designed for
        everyone, from beginners to professional athletes, with modern equipment, expert trainers,
        and personalized workout guidance. Whether your goal is weight loss, muscle gain, strength
        building, or improving endurance, we provide the right environment, support, and
        motivation to help you achieve it. Join us and become the strongest version of yourself.
      </p>
    </section>
  );
}
