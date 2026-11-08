import type { NextConfig } from "next";

/**
 * Two build flavors:
 * - Web (default): deployed to Vercel with cache components enabled.
 * - Native app (CAPACITOR_BUILD=1): static export into `out/`, bundled
 *   into the Android/iOS app by Capacitor. Cache components and the
 *   Turbopack CSS rule are incompatible with `output: "export"`, so
 *   they are only enabled for the web build.
 */
const isNativeBuild = process.env.CAPACITOR_BUILD === "1";

const turbopackCss = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css" as const,
      },
    },
  },
};

const nextConfig: NextConfig = isNativeBuild
  ? {
      output: "export",
      images: { unoptimized: true },
      ...turbopackCss,
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      ...turbopackCss,
    };

export default nextConfig;
