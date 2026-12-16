import type { NextConfig } from "next";

/**
 * The site is exported as plain static files (HTML, CSS, JS, images) into `out/`.
 * That's what Render's free Static Site service hosts: fast, on a CDN, and it
 * never "sleeps". Images are already optimised WebP files in public/images,
 * so Next's runtime image optimiser isn't needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  // /about -> /about/index.html, which every static host serves correctly.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
