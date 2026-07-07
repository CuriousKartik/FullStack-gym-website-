import { useReveal } from "../hooks/useReveal";

export default function Instagram() {
  const [ref, active] = useReveal();

  return (
    <section id="instagram" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Follow Our Journey</h2>
      <div className="insta-card">
        <div className="insta-image">
          <img src="/assets/images/instalogo.avif" alt="Instagram Preview" />
        </div>
        <div className="insta-content">
          <h3>Faran Fitness Zone</h3>
          <p>Daily workouts, transformations, motivation, gym updates, client results and fitness tips.</p>
          <a
            href="https://www.instagram.com/faranfitness_zone?igsh=MW81ZHR4NThxbDN2Yg=="
            target="_blank"
            rel="noreferrer"
          >
            <button className="insta-follow-btn">Follow on Instagram</button>
          </a>
        </div>
      </div>
    </section>
  );
}
