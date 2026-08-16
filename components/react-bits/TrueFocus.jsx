"use client";

import { useEffect, useState } from "react";

export default function TrueFocus({
  words,
  interval = 1800,
  className = "",
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [interval, words.length]);

  return (
    <div className={`flex flex-wrap gap-x-3 gap-y-2 ${className}`}>
      {words.map((word, index) => (
        <span
          key={word}
          className={`text-sm tracking-[0.16em] uppercase transition-all duration-500 ${
            index === active ? "text-gold blur-0" : "text-muted/50 blur-[1.5px]"
          }`}
        >
          {word}
        </span>
      ))}
    </div>
  );
}
