import Link from "next/link";

const SITE_URL = "https://extraordinarymediasolutions.live";

export default function QrPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-white/70">Muano QR Access</p>
        <h1 className="font-display text-4xl uppercase tracking-[0.14em] sm:text-6xl">Scan To Enter</h1>
        <p className="max-w-2xl text-sm text-white/80 sm:text-base">
          This QR opens the cinematic Muano and EMS experience instantly.
        </p>

        <div className="w-full max-w-md border border-white/25 bg-white p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:p-6">
          <img
            src="/qr/muano-ems-qr.png"
            alt="Muano and EMS QR code"
            className="mx-auto w-full"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/qr/muano-ems-qr.png"
            download
            className="inline-flex border border-white px-5 py-3 text-xs uppercase tracking-[0.14em] hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            Download PNG
          </a>
          <a
            href="/qr/muano-ems-qr.svg"
            download
            className="inline-flex border border-white/60 px-5 py-3 text-xs uppercase tracking-[0.14em] text-white/90 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
          >
            Download SVG
          </a>
          <Link
            href="/"
            className="inline-flex border border-white/40 px-5 py-3 text-xs uppercase tracking-[0.14em] text-white/80 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
          >
            Back To Site
          </Link>
        </div>

        <p className="text-xs uppercase tracking-[0.14em] text-white/60">{SITE_URL}</p>
      </section>
    </main>
  );
}
