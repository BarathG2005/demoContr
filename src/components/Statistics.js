"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ value, suffix = "+" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) return;

    const duration = 2000;
    const animateTime = 16; 
    const totalSteps = duration / animateTime;
    const increment = end / totalSteps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, animateTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-heading font-extrabold text-5xl md:text-6xl text-[#D4AF37]">
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const stats = [
    { value: "500", suffix: "+", label: "Projects Completed" },
    { value: "25", suffix: "+", label: "Years of Service" },
    { value: "150", suffix: "+", label: "Qualified Engineers" },
    { value: "98", suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-24 bg-transparent border-y border-white/5 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col gap-2"
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <span className="font-sans text-xs uppercase tracking-widest text-gray-400 font-semibold mt-2">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
