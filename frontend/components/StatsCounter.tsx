import React, { useEffect, useState, useRef } from "react";

interface Props {
  target: number;
  label: string;
  suffix?: string;
  duration?: number;
}

const StatsCounter: React.FC<Props> = ({ target, label, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = Date.now();
          const step = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-4xl md:text-5xl font-bold"
        style={{ fontFamily: "DM Serif Display, serif", color: "#E8C547" }}
      >
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm mt-2" style={{ color: "#D4CFC8" }}>{label}</div>
    </div>
  );
};

export default StatsCounter;
