import Image from "next/image";
import { site } from "@/data/site";

export default function ProfilePortrait({ available }) {
  return (
    <div className="relative mx-auto w-full max-w-[26rem]">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2rem] border border-gold/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-4 rounded-[1.4rem] border border-white/5"
        aria-hidden="true"
      />

      <div className="hero-grid relative overflow-hidden rounded-[1.6rem] border border-edge bg-card aspect-[4/5] sm:aspect-[5/6]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-gold/25"
          viewBox="0 0 400 480"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 90H140" stroke="currentColor" strokeWidth="1" />
          <path d="M260 90H360" stroke="currentColor" strokeWidth="1" />
          <path d="M40 390H140" stroke="currentColor" strokeWidth="1" />
          <path d="M260 390H360" stroke="currentColor" strokeWidth="1" />
          <path d="M40 90V150" stroke="currentColor" strokeWidth="1" />
          <path d="M360 90V150" stroke="currentColor" strokeWidth="1" />
          <path d="M40 390V330" stroke="currentColor" strokeWidth="1" />
          <path d="M360 390V330" stroke="currentColor" strokeWidth="1" />
          <circle cx="86" cy="210" r="4" fill="currentColor" />
          <circle cx="168" cy="248" r="4" fill="currentColor" />
          <circle cx="248" cy="196" r="4" fill="currentColor" />
          <circle cx="314" cy="268" r="4" fill="currentColor" />
          <path d="M86 210H168L248 196L314 268" stroke="currentColor" strokeWidth="1" />
          <rect x="70" y="194" width="32" height="32" rx="4" stroke="currentColor" />
          <rect x="152" y="232" width="32" height="32" rx="4" stroke="currentColor" />
          <rect x="232" y="180" width="32" height="32" rx="4" stroke="currentColor" />
          <rect x="298" y="252" width="32" height="32" rx="4" stroke="currentColor" />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center p-8">
          {available ? (
            <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] border border-white/10 bg-surface">
              <Image
                src={site.profileImage}
                alt={`${site.name}, professional portrait`}
                fill
                sizes="(max-width: 768px) 80vw, 360px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center rounded-[1.1rem] border border-white/8 bg-surface/80 text-center">
              <span className="font-display text-7xl tracking-wide text-gold sm:text-8xl">
                {site.initials}
              </span>
              <span className="mt-4 text-xs tracking-[0.28em] text-muted uppercase">
                Professional photograph
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
