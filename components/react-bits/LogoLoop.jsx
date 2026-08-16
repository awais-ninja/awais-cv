"use client";

export default function LogoLoop({
  items,
  speed = 28,
  className = "",
  ariaLabel = "Tools and platforms",
}) {
  const sequence = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
      <div
        className="animate-logo-loop flex w-max gap-8 pr-8"
        style={{ animationDuration: `${speed}s` }}
      >
        {sequence.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="shrink-0 text-sm tracking-[0.18em] text-muted uppercase"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
