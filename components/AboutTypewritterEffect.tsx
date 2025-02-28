"use client";
import { IconPrompt } from "@tabler/icons-react";
import { TypewriterEffect } from "./ui/typewriter-effect";

export function AboutTypeWriter({
  titleClassName,
  title,
}: {
  titleClassName: string;
  title: string;
}) {
  const words = [
    {
      text: title,
    },
  ];
  return (
    <div className="flex items-center justify-center gap-2">
      <IconPrompt size={24} color="#00ff99" />
      <TypewriterEffect words={words} className={titleClassName} />
    </div>
  );
}
