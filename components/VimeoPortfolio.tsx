"use client";

import { useEffect, useMemo, useState } from "react";

const vimeoIds = [
  "1066325344",
  "1066325689",
  "1066326104",
  "1066327143",
  "1066327315",
  "1066327933",
  "1066328101",
  "1066328421",
  "1066328599",
  "1066329650"
];

export default function VimeoPortfolio() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % vimeoIds.length);
    }, 9000);

    return () => window.clearInterval(interval);
  }, []);

  const activeId = vimeoIds[activeIndex];
  const src = useMemo(
    () =>
      `https://player.vimeo.com/video/${activeId}?autoplay=1&muted=1&loop=1&autopause=0&background=1&title=0&byline=0&portrait=0`,
    [activeId]
  );

  return (
    <div className="mt-10">
      <div className="overflow-hidden border border-white/20 bg-black/40">
        <div className="aspect-video w-full">
          <iframe
            key={activeId}
            src={src}
            className="h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
            allowFullScreen
            title={`Vimeo Portfolio Video ${activeIndex + 1}`}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {vimeoIds.slice(0, 6).map((id, index) => (
          <button
            key={id}
            onClick={() => setActiveIndex(index)}
            className={`border px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
              index === activeIndex ? "border-white bg-white text-black" : "border-white/35 text-white hover:border-white"
            }`}
            type="button"
          >
            Portfolio {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
