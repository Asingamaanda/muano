import Link from "next/link";

interface SplitSectionProps {
  leftHref: string;
  leftTitle: string;
  leftSubtitle: string;
  rightHref: string;
  rightTitle: string;
  rightSubtitle: string;
  floating?: boolean;
}

export default function SplitSection({
  leftHref,
  leftTitle,
  leftSubtitle,
  rightHref,
  rightTitle,
  rightSubtitle,
  floating = false
}: SplitSectionProps) {
  const sectionClass = floating
    ? "grid min-h-screen grid-cols-1 border-y border-white/25 backdrop-blur-[2px] md:grid-cols-2"
    : "grid min-h-screen grid-cols-1 border-y border-white/15 md:grid-cols-2";

  const leftPanelClass = floating
    ? "group relative z-20 flex min-h-[50vh] cursor-pointer flex-col justify-end border-b border-white/25 bg-black/35 p-8 pointer-events-auto md:min-h-screen md:border-b-0 md:border-r"
    : "group relative z-20 flex min-h-[50vh] cursor-pointer flex-col justify-end border-b border-white/15 bg-black p-8 pointer-events-auto md:min-h-screen md:border-b-0 md:border-r";

  const rightPanelClass = floating
    ? "group relative z-20 flex min-h-[50vh] cursor-pointer flex-col justify-end bg-black/40 p-8 pointer-events-auto md:min-h-screen"
    : "group relative z-20 flex min-h-[50vh] cursor-pointer flex-col justify-end bg-zinc-950 p-8 pointer-events-auto md:min-h-screen";

  return (
    <section className={sectionClass}>
      <Link
        href={leftHref}
        className={leftPanelClass}
        aria-label={leftTitle}
      >
        <span className="font-display text-5xl uppercase tracking-[0.12em] text-white transition-colors duration-500 group-hover:text-black sm:text-6xl">
          {leftTitle}
        </span>
        <span className="mt-3 text-base uppercase tracking-[0.1em] text-white/75 transition-colors duration-500 group-hover:text-black/80">
          {leftSubtitle}
        </span>
        <span className="mt-10 h-px w-full bg-white/30 transition-colors duration-500 group-hover:bg-black/40" />
        <span className="mt-4 inline-flex w-fit border border-white/40 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-black group-hover:text-black">
          Enter
        </span>
        <span className="pointer-events-none absolute inset-0 -z-10 bg-white opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>

      <Link
        href={rightHref}
        className={rightPanelClass}
        aria-label={rightTitle}
      >
        <span className="font-display text-5xl uppercase tracking-[0.12em] text-white transition-colors duration-500 group-hover:text-black sm:text-6xl">
          {rightTitle}
        </span>
        <span className="mt-3 text-base uppercase tracking-[0.1em] text-white/75 transition-colors duration-500 group-hover:text-black/80">
          {rightSubtitle}
        </span>
        <span className="mt-10 h-px w-full bg-white/30 transition-colors duration-500 group-hover:bg-black/40" />
        <span className="mt-4 inline-flex w-fit border border-white/40 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-black group-hover:text-black">
          Work With Us
        </span>
        <span className="pointer-events-none absolute inset-0 -z-10 bg-white opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>
    </section>
  );
}
