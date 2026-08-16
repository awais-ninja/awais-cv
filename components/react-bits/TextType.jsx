"use client";

import { useEffect, useState } from "react";

export default function TextType({
  text,
  className = "",
  speed = 18,
  startDelay = 200,
}) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    let index = 0;
    let intervalId;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setShown(text.slice(0, index));
        if (index >= text.length) clearInterval(intervalId);
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return (
    <span className={className}>
      {shown}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-gold align-middle">
        &nbsp;
      </span>
    </span>
  );
}
