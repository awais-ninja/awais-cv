"use client";

export default function ElectricBorder({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="animate-electric-border pointer-events-none absolute -inset-px rounded-[1.1rem] opacity-80" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
