"use client";

import { useId } from "react";

export default function PixelCard({ children, className = "" }) {
  const id = useId();

  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-edge bg-card ${className}`}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true">
        <defs>
          <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="transparent" />
            <rect width="1.5" height="1.5" fill="rgba(201,164,92,0.35)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
