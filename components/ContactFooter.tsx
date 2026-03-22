import Link from "next/link";

export default function ContactFooter() {
  return (
    <section className="border-t border-white/20 bg-black/80 px-6 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="https://wa.me/27723586167?text=Hi%20Muano%2C%20I%20would%20like%20to%20work%20with%20you."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center border border-white px-5 py-3 text-xs uppercase tracking-[0.14em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            Chat with Muano
          </Link>
          <Link
            href="/qr"
            className="inline-flex items-center justify-center border border-white/60 px-5 py-3 text-xs uppercase tracking-[0.14em] text-white/90 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
          >
            Get QR Code
          </Link>
          <Link
            href="/deploy"
            className="inline-flex items-center justify-center border border-emerald-400/70 px-5 py-3 text-xs uppercase tracking-[0.14em] text-emerald-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-300 hover:text-black"
          >
            Netlify Deploy
          </Link>
        </div>
        <p className="text-xs uppercase tracking-[0.14em] text-white/75">
          Site built by Extraordinary Media Solutions.
        </p>
      </div>
    </section>
  );
}
