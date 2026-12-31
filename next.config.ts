import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The old site was a single page with #anchors and one downloadable résumé.
    // Point the only real legacy file URLs at their new home.
    return [
      { source: "/thoughts", destination: "/showcase/thoughts", permanent: true },
      { source: "/showcase", destination: "/showcase/overview", permanent: true },
      { source: "/images/olmo-biancardi-resume2.pdf", destination: "/career", permanent: true },
      { source: "/images/olmo-biancardi-resume.pdf", destination: "/career", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
