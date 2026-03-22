import FadeInSection from "@/components/FadeInSection";
import ContactFooter from "@/components/ContactFooter";
import SplitSection from "@/components/SplitSection";
import AutoplayVideo from "@/components/AutoplayVideo";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-black text-white">
      <AutoplayVideo
        className="pointer-events-none absolute inset-0 z-0 h-screen w-full object-cover opacity-70 will-change-transform [transform:translateZ(0)] lg:fixed lg:h-full"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        sources={[
          {
            src: "/videos/muano-landing-mobile.mp4",
            type: "video/mp4",
            media: "(max-width: 1024px)"
          },
          {
            src: "/videos/muano-landing-lite.mp4",
            type: "video/mp4"
          }
        ]}
      />
      <div className="pointer-events-none absolute inset-0 z-0 h-screen bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5),rgba(0,0,0,0.8)),radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_55%)] lg:fixed lg:h-full" />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-display text-7xl uppercase tracking-[0.2em] sm:text-8xl md:text-9xl">MUANO</h1>
          <p className="mt-6 text-xl font-semibold uppercase tracking-[0.15em] text-silver sm:text-2xl">
            Sound. Vision. Story.
          </p>
          <p className="mt-5 text-base uppercase tracking-[0.1em] text-white/90 sm:text-lg">
            Creative Director | Lead Video Editor | Head of EMS
          </p>
        </div>
      </section>

      <FadeInSection className="relative z-10 flex min-h-[90vh] items-center px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-2">
          <article className="border border-white/25 bg-black/55 p-6 backdrop-blur-[2px] sm:p-8">
            <p className="font-display text-3xl uppercase tracking-[0.14em] sm:text-4xl">Muano</p>
            <div className="mt-6 space-y-3 text-sm uppercase tracking-[0.12em] text-white/90 sm:text-base">
              <p>Creative Director</p>
              <p>Lead Video Editor</p>
              <p>Head of Extraordinary Media Solutions</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/27623586167?text=Hi%20Muano%2C%20I%20would%20like%20to%20work%20with%20you."
                target="_blank"
                rel="noreferrer"
                className="inline-flex border border-white px-5 py-3 text-xs uppercase tracking-[0.14em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
              >
                Chat with Muano
              </a>
              <Link
                href="/qr"
                className="inline-flex border border-white/60 px-5 py-3 text-xs uppercase tracking-[0.14em] text-white/90 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
              >
                Get QR Code
              </Link>
            </div>
          </article>

          <article className="overflow-hidden border border-white/25 bg-black/40">
            <AutoplayVideo
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              src="/videos/muano-about-screenplay-lite.mp4"
            />
          </article>
        </div>
      </FadeInSection>

      <FadeInSection className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
        <div className="mx-auto w-full max-w-5xl">
          <div className="grid gap-4 text-center sm:grid-cols-3">
            {["Raw", "Cinematic", "African"].map((word, index) => (
              <div
                key={word}
                className="border border-white/30 bg-black/35 px-6 py-10 backdrop-blur-[2px] transition duration-500 hover:scale-[1.02] hover:border-white/50"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <p className="font-display text-5xl uppercase tracking-[0.15em]">{word}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-xl text-white/90 sm:text-2xl">
            Cinematic. Precise. Intentional.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="relative z-10" delay={120}>
        <SplitSection
          leftHref="/muano"
          leftTitle="Enter Muano"
          leftSubtitle="Creative Direction. Editing. Motion."
          rightHref="/ems#live-site"
          rightTitle="Work With Us"
          rightSubtitle="Media Production. Branding. Events. extraordinarymediasolutions.live"
          floating
        />
      </FadeInSection>

      <ContactFooter />
    </main>
  );
}
