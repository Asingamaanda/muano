interface VideoBlockProps {
  title: string;
  description: string;
  videoSrc: string;
  className?: string;
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
}

export default function VideoBlock({
  title,
  description,
  videoSrc,
  className = "",
  controls = true,
  autoPlay = false,
  muted = true,
  loop = true
}: VideoBlockProps) {
  return (
    <article
      className={`group relative overflow-hidden border border-white/15 bg-black transition duration-500 hover:-translate-y-1 hover:scale-[1.01] hover:border-white/40 ${className}`}
    >
      <video
        className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:opacity-90"
        src={videoSrc}
        controls={controls}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 to-transparent p-5">
        <h3 className="font-display text-3xl uppercase tracking-[0.11em] text-white">{title}</h3>
        <p className="mt-2 text-sm uppercase tracking-[0.08em] text-white/80">{description}</p>
      </div>
    </article>
  );
}
