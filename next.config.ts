import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`.
 * No Node.js server is needed in production — upload `out/` to any static
 * host (Hostinger public_html). The contact form posts to `public/contact.php`.
 */
const nextConfig: NextConfig = {
  output: "export",
  // /about -> /about/index.html, which Apache/LiteSpeed serve without rewrites
  trailingSlash: true,
  images: {
    // Image optimization needs a server; serve the files as-is instead
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
