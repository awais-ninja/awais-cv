"use client";

import ClickSpark from "@/components/react-bits/ClickSpark";
import usePrefersReducedMotion from "@/lib/usePrefersReducedMotion";

export default function ClickSparkProvider({ children }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return children;
  }

  return (
    <ClickSpark sparkColor="#C9A45C" sparkSize={8} sparkRadius={16} sparkCount={6} duration={420}>
      {children}
    </ClickSpark>
  );
}
