"use client";

export default function StarBorder({
  as: Component = "div",
  className = "",
  color = "#C9A45C",
  speed = "7s",
  thickness = 1,
  children,
  ...rest
}) {
  return (
    <Component
      className={`relative inline-block overflow-hidden rounded-full ${className}`}
      style={{ padding: `${thickness}px`, ...rest.style }}
      {...rest}
    >
      <span
        className="animate-star-movement-bottom pointer-events-none absolute right-[-250%] bottom-[-11px] z-0 h-[50%] w-[300%] rounded-full opacity-70"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 12%)`,
          animationDuration: speed,
        }}
      />
      <span
        className="animate-star-movement-top pointer-events-none absolute top-[-10px] left-[-250%] z-0 h-[50%] w-[300%] rounded-full opacity-70"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 12%)`,
          animationDuration: speed,
        }}
      />
      <span className="relative z-10 block">{children}</span>
    </Component>
  );
}
