import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "SkillLens — Turn any website into a design skill",
  description:
    "Capture design tokens, component measurements and visual references for coding agents with the SkillLens browser extension.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">{children}</body>
    </html>
  );
}
