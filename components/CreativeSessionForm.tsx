"use client";

import { FormEvent, useState } from "react";

const WHATSAPP_NUMBER = "27723586167";

type SessionFormData = {
  fullName: string;
  phoneNumber: string;
  email: string;
  businessName: string;
  serviceNeeded: string;
  budgetRange: string;
  timeline: string;
  projectBrief: string;
};

const initialState: SessionFormData = {
  fullName: "",
  phoneNumber: "",
  email: "",
  businessName: "",
  serviceNeeded: "",
  budgetRange: "",
  timeline: "",
  projectBrief: ""
};

function buildWhatsAppMessage(values: SessionFormData) {
  return [
    "DO IT NOW - NEW CREATIVE SESSION REQUEST",
    "",
    `Name: ${values.fullName}`,
    `Phone: ${values.phoneNumber}`,
    `Email: ${values.email || "Not provided"}`,
    `Business/Brand: ${values.businessName || "Not provided"}`,
    `Service Needed: ${values.serviceNeeded}`,
    `Budget Range: ${values.budgetRange || "Not provided"}`,
    `Timeline: ${values.timeline || "Not provided"}`,
    "",
    "Project Brief:",
    values.projectBrief
  ].join("\n");
}

export default function CreativeSessionForm() {
  const [formData, setFormData] = useState<SessionFormData>(initialState);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = buildWhatsAppMessage(formData);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl border border-white/20 bg-zinc-950/60 p-6 sm:p-8">
      <h3 className="font-display text-4xl uppercase tracking-[0.14em] sm:text-5xl">Book A Creative Session</h3>
      <p className="mt-4 text-sm uppercase tracking-[0.1em] text-white/80 sm:text-base">
        Fill this in and send directly to Muano on WhatsApp.
      </p>
      <p className="mt-3 font-display text-2xl uppercase tracking-[0.18em] text-emerald-300 sm:text-3xl">Do It Now</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Full Name *
          <input
            required
            value={formData.fullName}
            onChange={(event) => setFormData((current) => ({ ...current, fullName: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          />
        </label>

        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Phone Number *
          <input
            required
            value={formData.phoneNumber}
            onChange={(event) => setFormData((current) => ({ ...current, phoneNumber: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          />
        </label>

        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Email
          <input
            type="email"
            value={formData.email}
            onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          />
        </label>

        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Business / Brand
          <input
            value={formData.businessName}
            onChange={(event) => setFormData((current) => ({ ...current, businessName: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          />
        </label>

        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Service Needed *
          <select
            required
            value={formData.serviceNeeded}
            onChange={(event) => setFormData((current) => ({ ...current, serviceNeeded: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          >
            <option value="">Select service</option>
            <option value="Creative Direction & Video Editing">Creative Direction & Video Editing</option>
            <option value="Recording & Audio Production">Recording & Audio Production</option>
            <option value="Video Production">Video Production</option>
            <option value="Branding & Design">Branding & Design</option>
            <option value="Event Media & Sound">Event Media & Sound</option>
          </select>
        </label>

        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Budget Range
          <input
            value={formData.budgetRange}
            onChange={(event) => setFormData((current) => ({ ...current, budgetRange: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-left text-xs uppercase tracking-[0.14em] text-white/80">
          Timeline
          <input
            value={formData.timeline}
            onChange={(event) => setFormData((current) => ({ ...current, timeline: event.target.value }))}
            className="mt-2 w-full border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
          />
        </label>
      </div>

      <label className="mt-4 block text-left text-xs uppercase tracking-[0.14em] text-white/80">
        Project Brief *
        <textarea
          required
          value={formData.projectBrief}
          onChange={(event) => setFormData((current) => ({ ...current, projectBrief: event.target.value }))}
          rows={5}
          className="mt-2 w-full resize-y border border-white/35 bg-black/70 px-3 py-2 text-sm text-white outline-none transition focus:border-emerald-300"
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex border border-emerald-300 px-6 py-3 text-xs uppercase tracking-[0.16em] text-emerald-200 transition hover:-translate-y-0.5 hover:bg-emerald-300 hover:text-black"
      >
        Send To WhatsApp Now
      </button>

      <p className="mt-4 text-xs uppercase tracking-[0.1em] text-white/60">
        WhatsApp opens with your completed message ready to send.
      </p>
    </form>
  );
}
