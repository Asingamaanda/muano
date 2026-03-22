"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, RefObject } from "react";

type SectionTag = "section" | "div";

interface FadeInSectionProps extends HTMLAttributes<HTMLElement> {
  as?: SectionTag;
  delay?: number;
}

export default function FadeInSection({
  as = "section",
  delay = 0,
  className = "",
  children,
  style,
  ...props
}: FadeInSectionProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const mergedStyle: CSSProperties = { ...style, transitionDelay: `${delay}ms` };

  if (as === "div") {
    return (
      <div
        ref={ref as RefObject<HTMLDivElement>}
        className={`section-fade ${visible ? "is-visible" : ""} ${className}`.trim()}
        style={mergedStyle}
        {...props}
      >
        {children}
      </div>
    );
  }

  return (
    <section
      ref={ref as RefObject<HTMLElement>}
      className={`section-fade ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={mergedStyle}
      {...props}
    >
      {children}
    </section>
  );
}
