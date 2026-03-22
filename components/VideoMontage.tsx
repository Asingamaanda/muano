"use client";

import { useEffect, useState } from "react";

interface VideoMontageProps {
  videos: string[];
  intervalMs?: number;
}

export default function VideoMontage({ videos, intervalMs = 4200 }: VideoMontageProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (videos.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % videos.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, videos.length]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {videos.map((videoSrc, index) => (
        <video
          key={videoSrc}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src={videoSrc}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),rgba(0,0,0,0.75)),radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),transparent_42%)]" />
    </div>
  );
}
