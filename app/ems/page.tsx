import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import FadeInSection from "@/components/FadeInSection";
import VimeoPortfolio from "@/components/VimeoPortfolio";

const EMS_SITE_URL = "https://extraordinarymediasolutions.live";

const services = [
  "Creative Direction & Video Editing",
  "Recording & Audio Production",
  "Video Production",
  "Branding & Design",
  "Event Media & Sound"
];

export default function EMSPage() {
  return (
    <main className="bg-black text-white">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_55%),linear-gradient(to_bottom,#060606,#000)]" />
        <div className="relative z-10 text-center">
          <h1 className="font-display text-5xl uppercase tracking-[0.12em] sm:text-7xl md:text-8xl">
            Extraordinary Media Solutions
          </h1>
          <p className="mt-6 text-lg text-white/85 sm:text-2xl">Led by Muano, we create media that moves brands.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={EMS_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex border border-white px-6 py-3 text-xs uppercase tracking-[0.17em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              Open Live Site
            </a>
            <Link
              href="/"
              className="inline-flex border border-white/55 px-6 py-3 text-xs uppercase tracking-[0.17em] text-white/90 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
            >
              Back Home
            </Link>
          </div>
        </div>
      </section>

      <FadeInSection id="live-site" className="min-h-screen px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-5xl uppercase tracking-[0.14em] sm:text-6xl">Live Website</h2>
          <p className="mt-5 max-w-3xl text-base text-white/80 sm:text-lg">
            The active EMS website is embedded below so visitors can browse it without leaving this experience.
          </p>
          <div className="mt-8 overflow-hidden border border-white/20 bg-black/60 shadow-[0_20px_70px_rgba(0,0,0,0.45)]">
            <iframe
              title="Extraordinary Media Solutions live site"
              src={EMS_SITE_URL}
              className="h-[78vh] w-full bg-black"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.12em] text-white/60">
            If your browser blocks embedded content, open it directly:
            {" "}
            <a href={EMS_SITE_URL} target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
              extraordinarymediasolutions.live
            </a>
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="min-h-screen px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-5xl uppercase tracking-[0.14em] sm:text-6xl">Services</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <article
                key={service}
                className="border border-white/15 bg-zinc-950/60 p-8 text-lg uppercase tracking-[0.08em] transition duration-500 hover:-translate-y-1 hover:scale-[1.02] hover:border-white/40"
              >
                {service}
              </article>
            ))}
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="min-h-[80vh] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-5xl uppercase tracking-[0.14em] sm:text-6xl">Portfolio</h2>
          <VimeoPortfolio />
          <Link
            href="https://vimeo.com/showcase/11623922?share=copy&fl=sc&fe=fs"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex border border-white px-5 py-3 text-xs uppercase tracking-[0.16em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            View Full Vimeo Showcase
          </Link>
        </div>
      </FadeInSection>

      <FadeInSection className="flex min-h-[55vh] items-center justify-center px-6 py-20">
        <div className="text-center">
          <Link
            href="#"
            className="inline-flex border border-white px-9 py-4 text-sm uppercase tracking-[0.16em] hover:-translate-y-0.5 hover:bg-white hover:text-black hover:shadow-glow"
          >
            Book a Creative Session
          </Link>
          <p className="mt-12 font-display text-3xl uppercase tracking-[0.12em] text-white/85 sm:text-5xl">
            Built for creators. Trusted by brands. Led by Muano.
          </p>
        </div>
      </FadeInSection>

      <ContactFooter />
    </main>
  );
}
