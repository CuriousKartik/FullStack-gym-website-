import { useEffect, useRef, useState } from "react";

// Animates a number from 0 -> target when the element scrolls into view.
export const useCounter = (target) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            let current = 0;
            const step = Math.ceil(target / 50);
            const interval = setInterval(() => {
              current += step;
              if (current >= target) {
                setCount(target);
                clearInterval(interval);
              } else {
                setCount(current);
              }
            }, 40);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return [ref, count];
};
