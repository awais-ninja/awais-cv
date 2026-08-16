"use client";

import { useRef, useState } from "react";

export default function BorderGlow({ children, className = "" }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });

  function handleMove(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setPosition({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`relative rounded-2xl p-px ${className}`}
      style={{
        background: `radial-gradient(280px circle at ${position.x}% ${position.y}%, rgba(201,164,92,0.55), transparent 45%)`,
      }}
    >
      <div className="h-full rounded-[calc(1rem-1px)] bg-card">{children}</div>
    </div>
  );
}
