import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  statement?: string;
  videoSrc: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function Hero({
  title,
  subtitle,
  statement,
  videoSrc,
  ctaLabel,
  ctaHref
}: HeroProps) {
  return (
    <section className="cinematic-vignette relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6 py-20 text-center">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        autoPlay
        muted
        loop
        playsInline
        src={videoSrc}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6),rgba(0,0,0,0.82))]" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <h1 className="font-display text-7xl uppercase tracking-[0.2em] sm:text-8xl md:text-9xl">{title}</h1>
        <p className="mt-6 text-xl font-semibold uppercase tracking-[0.15em] text-silver sm:text-2xl">{subtitle}</p>
        {statement ? <p className="mt-5 text-base text-white/85 sm:text-lg">{statement}</p> : null}
        {ctaLabel && ctaHref ? (
          <Link
            href={ctaHref}
            className="mt-10 inline-flex border border-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            {ctaLabel}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
