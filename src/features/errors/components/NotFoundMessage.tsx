"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Anything can happen in life, especially nothing.",
  "No sane person fears nothingness.",
  "Perhaps the absence is the work.",
  "Everything already exists, it's just not here.",
  "You've arrived at nowhere in particular.",
  "A work yet to exist.",
  "Maybe another time.",
  "Nothing, for now.",
];

export function NotFoundMessage() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const randomIndex = Math.floor(
        Math.random() * MESSAGES.length
      );

      setMessage(MESSAGES[randomIndex]);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return <span>{message || "\u00a0"}</span>;
}