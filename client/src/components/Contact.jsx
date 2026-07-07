import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { getGymStatus } from "../utils/gymStatus";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export default function Contact() {
  const [ref, active] = useReveal();
  const [status, setStatus] = useState(getGymStatus());

  useEffect(() => {
    setStatus(getGymStatus());
  }, []);

  return (
    <section
  id="contact"
  ref={ref}
  className={`reveal ${active ? "active" : ""}`}
>
  <h2>Contact Us</h2>

  <div className="contact-info">

    <p>
      <FaPhoneAlt className="contact-icon" />
      <strong> Phone:</strong>{" "}
      <a href="tel:+918960764819">8960764819</a>
    </p>

    <p>
      <FaEnvelope className="contact-icon" />
      <strong> Email:</strong>{" "}
      <a href="mailto:faranfitnesszone@gmail.com">
        faranfitnesszone@gmail.com
      </a>
    </p>

    <p>
     
      <strong> WhatsApp:</strong>{" "}
      <a
        href="https://wa.me/918960764819"
        target="_blank"
        rel="noreferrer"
      >
         <FaWhatsapp className="contact-icon whatsapp" />
      </a>
    </p>

    <p>
      <FaMapMarkerAlt className="contact-icon location" />
      <strong> Location:</strong> Kidwai Nagar, Kanpur
    </p>

    <p>
      <FaClock className="contact-icon" />
      <strong> Morning:</strong> 6:00 AM - 12:00 PM
    </p>

    <p>
      <FaClock className="contact-icon" />
      <strong> Evening:</strong> 5:00 PM - 11:00 PM
    </p>

    <p id="gym-status" style={{ color: status.color }}>
      {status.text}
    </p>

  </div>

      <div className="map-container">
        <iframe
          title="Faran Fitness Zone Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.548411415771!2d80.3283861!3d26.4380459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c47dc35b1cfbf%3A0xd04fce76065e7519!2sFARAN%20FITNESS%20ZONE!5e0!3m2!1sen!2sin!4v1783091762092!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
