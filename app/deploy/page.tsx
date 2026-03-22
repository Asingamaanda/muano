import Link from "next/link";

export default function DeployPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <section className="mx-auto flex w-full max-w-4xl flex-col items-center gap-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-emerald-200">Netlify Ready</p>
        <h1 className="font-display text-4xl uppercase tracking-[0.14em] sm:text-6xl">Deploy Muano Live</h1>
        <p className="max-w-2xl text-sm text-white/80 sm:text-base">
          This project is configured for Netlify with Next.js support, Node 20, and custom domain redirects.
        </p>

        <a
          href="https://www.netlify.com"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center justify-center border border-white/25 bg-white/5 px-6 py-4 hover:-translate-y-0.5 hover:border-white/60"
        >
          <img
            src="https://www.netlify.com/v3/img/components/netlify-color-accent.svg"
            alt="Deploys by Netlify"
            className="h-8 w-auto transition duration-300 group-hover:scale-[1.03]"
          />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://app.netlify.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex border border-white px-5 py-3 text-xs uppercase tracking-[0.14em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            Open Netlify
          </a>
          <a
            href="https://extraordinarymediasolutions.live"
            target="_blank"
            rel="noreferrer"
            className="inline-flex border border-white/60 px-5 py-3 text-xs uppercase tracking-[0.14em] text-white/90 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
          >
            Open Live Domain
          </a>
          <Link
            href="/"
            className="inline-flex border border-white/40 px-5 py-3 text-xs uppercase tracking-[0.14em] text-white/80 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
          >
            Back To Site
          </Link>
        </div>
      </section>
    </main>
  );
}
