"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, site } from "@/data/site";
import DownloadCvButton from "@/components/DownloadCvButton";
import Magnet from "@/components/react-bits/Magnet";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent transition-colors",
        (scrolled || open) && "border-edge bg-background/88 backdrop-blur-md",
      )}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-3 lg:h-[4.5rem]">
        <a href="#home" className="flex shrink-0 items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md border border-gold/40 font-display text-sm text-gold">
            {site.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:inline">
            {site.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <Magnet padding={24} magnetStrength={10}>
              <a href="#contact" className="btn btn-secondary cursor-pointer text-sm">
                Contact Me
              </a>
            </Magnet>
          </div>
          <Magnet padding={24} magnetStrength={10}>
            <DownloadCvButton className="px-3 text-sm sm:px-5" />
          </Magnet>
          <button
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-edge text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-edge bg-background xl:hidden"
      >
        <nav aria-label="Mobile" className="section-shell flex flex-col gap-1 py-4">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-3 text-base text-muted hover:bg-surface hover:text-white"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-3 px-3 pb-2 sm:hidden">
            <a href="#contact" className="btn btn-secondary w-full" onClick={() => setOpen(false)}>
              Contact Me
            </a>
            <DownloadCvButton className="w-full" />
          </div>
        </nav>
      </div>
    </header>
  );
}
