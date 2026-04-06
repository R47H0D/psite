"use client";

import { useEffect, useState } from "react";

export default function TypingText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 50); // speed (lower = faster)

    return () => clearInterval(interval);
  }, [text]);

  return <h1 className="text-2xl">{displayed}</h1>;
}
