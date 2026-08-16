"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FadeContent({
  children,
  blur = false,
  duration = 800,
  ease = "power2.out",
  delay = 0,
  threshold = 0.12,
  initialOpacity = 0,
  className = "",
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const startPct = (1 - threshold) * 100;
    const seconds = duration > 10 ? duration / 1000 : duration;

    gsap.set(el, {
      autoAlpha: initialOpacity,
      filter: blur ? "blur(8px)" : "blur(0px)",
    });

    const timeline = gsap.timeline({ paused: true, delay: delay > 10 ? delay / 1000 : delay });
    timeline.to(el, {
      autoAlpha: 1,
      filter: "blur(0px)",
      duration: seconds,
      ease,
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: `top ${startPct}%`,
      once: true,
      onEnter: () => timeline.play(),
    });

    return () => {
      trigger.kill();
      timeline.kill();
      gsap.killTweensOf(el);
    };
  }, [blur, duration, ease, delay, threshold, initialOpacity]);

  return (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  );
}
