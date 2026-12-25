import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { preview } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Kept in the project so the typography never depends on reaching Google Fonts.
const bodoni = localFont({
  src: "./fonts/bodoni-moda.woff2",
  weight: "400 900",
  variable: "--font-bodoni",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const title = preview.title("");
const { description } = preview;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#070605",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
