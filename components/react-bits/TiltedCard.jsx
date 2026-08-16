"use client";

import { useRef, useState } from "react";

export default function TiltedCard({ children, className = "" }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState("rotateX(0deg) rotateY(0deg)");

  function handleMove(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTransform(`rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg)`);
  }

  return (
    <div
      ref={ref}
      className={`[perspective:1200px] ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={() => setTransform("rotateX(0deg) rotateY(0deg)")}
    >
      <div
        className="h-full w-full will-change-transform"
        style={{ transform, transition: "transform 0.18s ease-out" }}
      >
        {children}
      </div>
    </div>
  );
}
