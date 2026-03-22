import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import "@/styles/cinematic.css";

const displayFont = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display"
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Muano | Cinematic Experience",
  description: "Sound. Vision. Story. Extraordinary Media Solutions."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
