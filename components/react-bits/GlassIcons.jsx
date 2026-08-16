"use client";

export default function GlassIcons({ items }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Wrapper = item.href ? "a" : "div";
        return (
          <li key={item.label}>
            <Wrapper
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="card card-hover flex min-w-0 items-start gap-4 p-5 backdrop-blur-md"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gold">
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{item.label}</span>
                <span className="break-email mt-1 block font-medium text-white">
                  {item.value}
                </span>
              </span>
            </Wrapper>
          </li>
        );
      })}
    </ul>
  );
}
