"use client";

import { useEffect, useRef } from "react";
import type { VideoHTMLAttributes } from "react";

interface VideoSource {
  src: string;
  type?: string;
  media?: string;
}

interface AutoplayVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  sources?: VideoSource[];
}

export default function AutoplayVideo({ sources, children, ...props }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Some browsers delay autoplay until a user interaction.
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        tryPlay();
      }
    };

    tryPlay();
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("pointerdown", tryPlay, { passive: true });

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
    };
  }, []);

  return (
    <video ref={videoRef} {...props}>
      {sources?.map((source) => (
        <source key={`${source.src}-${source.media ?? "all"}`} src={source.src} type={source.type} media={source.media} />
      ))}
      {children}
    </video>
  );
}
