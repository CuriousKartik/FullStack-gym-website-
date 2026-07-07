import { useReveal } from "../hooks/useReveal";

// Static fallback images; admin-uploaded gallery images from Supabase can be
// merged in here later by fetching a "gallery" table/listing if desired.
const gymPhotos = [
  "/assets/images/gym1.jpg",
  "/assets/images/gym2.jpg",
  "/assets/images/gym3.jpg",
  "/assets/images/gym4.jpg",
];

export default function Gallery() {
  const [ref, active] = useReveal();

  return (
    <section id="gallery" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Gallery</h2>
      <div id="gallery-container">
        {gymPhotos.map((photo) => (
          <img key={photo} src={photo} className="gallery-img" alt="Gym" />
        ))}
      </div>
    </section>
  );
}
