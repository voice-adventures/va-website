import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files, so the site is exported to /out.
  output: "export",
  images: { unoptimized: true },
  // Set by the deploy workflow while the site lives under a path such as
  // /va-website. Empty for local development and on a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
};

export default nextConfig;
