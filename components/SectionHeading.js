"use client";

import BlurText from "@/components/react-bits/BlurText";
import FadeContent from "@/components/react-bits/FadeContent";
import ShinyText from "@/components/react-bits/ShinyText";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  return (
    <FadeContent
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("mb-3 text-xs font-semibold tracking-[0.22em] uppercase", align === "center" && "flex justify-center")}>
          <ShinyText text={eyebrow} color="#C9A45C" shineColor="#E5C77A" speed={3} />
        </p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
        <BlurText text={title} delay={40} className={align === "center" ? "justify-center" : ""} />
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </FadeContent>
  );
}
