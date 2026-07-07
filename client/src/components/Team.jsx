import { useReveal } from "../hooks/useReveal";

export default function Team() {
  const [ref, active] = useReveal();

  return (
    <section id="team" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Our Team</h2>
      <div className="team-container">
        <div className="team-card owner-card">
          <img src="/assets/images/owner.jpeg" alt="Gym Owner" />
          <div className="team-info">
            <h3>Hanzala Faran</h3>
            <span>Founder & Gym Owner</span>
            <p>
              10+ years of fitness excellence. Built Faran Fitness Zone with one mission —
              creating stronger bodies and stronger minds.
            </p>
            <div className="stats">
              <div>
                <h4>500+</h4>
                <p>Members</p>
              </div>
              <div>
                <h4>10+</h4>
                <p>Years</p>
              </div>
              <div>
                <h4>350+</h4>
                <p>Transformations</p>
              </div>
            </div>
          </div>
        </div>

        <div className="trainer-grid">
          <div className="team-card">
            <img src="/assets/images/trainer1.jpeg" alt="Trainer" />
            <div className="team-info">
              <h3>Saurabh Gulati</h3>
              <span>Strength Coach</span>
              <p>Expert in strength training, muscle building and powerlifting.</p>
              <p>
                <strong>Experience:</strong> 5 Years
              </p>
              <p>
                <strong>Clients Trained:</strong> 220+
              </p>
            </div>
          </div>
          {/* <div className="team-card">
            <img src="/assets/images/trainer2.jpg" alt="Trainer" />
            <div className="team-info">
              <h3>Rahul Singh</h3>
              <span>Fat Loss Specialist</span>
              <p>Specializes in fat loss transformation and body conditioning.</p>
              <p>
                <strong>Experience:</strong> 5 Years
              </p>
              <p>
                <strong>Clients Trained:</strong> 180+
              </p>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
