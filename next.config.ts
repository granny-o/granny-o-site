import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Wire up the already-installed Tailwind v4 Turbopack loader. Without this
  // rule, `@import "tailwindcss"` is never compiled and no utility classes ship.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
