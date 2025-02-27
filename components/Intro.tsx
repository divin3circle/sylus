import React from "react";
import { FlipWords } from "./ui/flip-words";

export function IntroText() {
  const words = [
    "Software Developer",
    "Frontend Engineer",
    "Blockchain & Web3 Developer",
  ];

  return (
    <div className="mb-4">
      <div className="md:text-lg w-full mx-auto font-normal flex items-center justify-center md:justify-start text-accent">
        <FlipWords words={words} /> <br />
      </div>
    </div>
  );
}
