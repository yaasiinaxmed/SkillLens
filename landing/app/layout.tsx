import type { Metadata } from "next";
import "./globals.css";

const title = "SkillLens — Turn any website into a design skill";
const description =
  "Capture a page or component and give your AI coding agent a design reference with colors, typography, layout measurements, and a screenshot.";
const image = {
  url: "/skilllens-cover.png",
  width: 2400,
  height: 1124,
  type: "image/png",
  alt: "SkillLens browser extension with Scan page and Pick element controls",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://skilllens.yasinahmed.xyz"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    siteName: "SkillLens",
    type: "website",
    url: "/",
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">{children}</body>
    </html>
  );
}
