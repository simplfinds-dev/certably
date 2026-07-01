import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the scanning stack out of the bundler. axe-core's source is injected
  // verbatim into the target page by @axe-core/playwright; if Turbopack/webpack
  // transforms or minifies it, the injected script breaks ("t is not defined").
  // Playwright must also stay external so it can locate its browser binaries.
  serverExternalPackages: [
    "playwright",
    "playwright-core",
    "@axe-core/playwright",
    "axe-core",
  ],
};

export default nextConfig;
