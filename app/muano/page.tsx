import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import FadeInSection from "@/components/FadeInSection";
import Hero from "@/components/Hero";
import VideoBlock from "@/components/VideoBlock";

export default function MuanoPage() {
  return (
    <main className="bg-black text-white">
      <Hero
        title="Muano"
        subtitle="Creative Director | Lead Video Editor | Head of EMS"
        videoSrc="/videos/muano-hero.mp4"
        ctaLabel="Back Home"
        ctaHref="/"
      />

      <FadeInSection className="min-h-screen px-6 py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
          <h2 className="font-display text-5xl uppercase tracking-[0.14em] sm:text-6xl">Lead Editing Reel</h2>
          <p className="max-w-3xl text-sm uppercase tracking-[0.1em] text-white/85 sm:text-base">
            Muano leads the creative vision at Extraordinary Media Solutions, directing and editing cinematic visuals for
            artists, events, and brands.
          </p>
          <VideoBlock
            title="Featured Piece"
            description="Directed and edited by Muano with matched cinematic color grade."
            videoSrc="/videos/muano-featured.mp4"
            className="mx-auto w-full max-w-xl aspect-[9/16]"
          />
        </div>
      </FadeInSection>

      <FadeInSection className="min-h-[70vh] px-6 py-20">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-center border border-white/20 bg-zinc-950/50 p-10 text-center">
          <h3 className="font-display text-5xl uppercase tracking-[0.14em] sm:text-6xl">Social</h3>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="https://www.instagram.com/muano_____/"
              target="_blank"
              rel="noreferrer"
              className="border border-white px-8 py-3 text-sm uppercase tracking-[0.16em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              Instagram
            </Link>
            <Link
              href="https://www.tiktok.com/@muanox"
              target="_blank"
              rel="noreferrer"
              className="border border-white px-8 py-3 text-sm uppercase tracking-[0.16em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              TikTok
            </Link>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="flex min-h-[50vh] items-center justify-center px-6 py-20">
        <p className="max-w-3xl text-center font-display text-5xl uppercase tracking-[0.14em] text-white sm:text-6xl">
          Creative direction with cinematic precision.
        </p>
      </FadeInSection>

      <ContactFooter />
    </main>
  );
}
