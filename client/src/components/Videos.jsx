import { useReveal } from "../hooks/useReveal";

export default function Videos() {
  const [ref, active] = useReveal();

  return (
    <section
      id="videos"
      ref={ref}
      className={`reveal ${active ? "active" : ""}`}
    >
      <h2>Workout Videos</h2>

      <div className="video-container">
        <video
          autoPlay
          muted
          loop
          playsInline
          controls
          poster="/assets/images/video-cover.jpg"
        >
          <source src="/assets/videos/workout1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}