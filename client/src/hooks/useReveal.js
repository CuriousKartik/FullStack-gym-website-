import { useEffect, useRef, useState } from "react";

// Adds the "active" class once a section scrolls near the viewport (matches original reveal.js behavior).
export const useReveal = () => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        setActive(true);
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return [ref, active];
};
