import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import FadeInSection from "@/components/FadeInSection";
import VimeoPortfolio from "@/components/VimeoPortfolio";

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
          <Link
            href="/"
            className="mt-10 inline-flex border border-white px-6 py-3 text-xs uppercase tracking-[0.17em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            Back Home
          </Link>
        </div>
      </section>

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
