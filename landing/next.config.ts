import { copyFileSync } from "node:fs";
import { join } from "node:path";
// A Vercel project rooted at landing/ skips the repository packaging script.
for (const name of [
  "SkillLens.zip",
  "SkillLens-Firefox.zip",
  "SkillLens-Safari.zip",
]) {
  copyFileSync(
    join(process.cwd(), "..", "release", name),
    join(process.cwd(), "public", name),
  );
}
import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'none'; img-src 'self' data:; font-src 'self'",
          },
        ],
      },
    ];
  },
};
export default config;
