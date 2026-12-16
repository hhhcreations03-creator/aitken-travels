/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first: photos come out roughly a third smaller than WebP on browsers that support it.
    formats: ["image/avif", "image/webp"],
    // Site photos never change at the same URL, so let the optimiser keep them for a month.
    minimumCacheTTL: 2678400,
  },
  // Room types no longer on the Booking.com listing (Dec 2026): send old links to the rooms page.
  async redirects() {
    return [
      "superior-king-balcony-garden-pool-view",
      "deluxe-king-private-kitchen",
      "deluxe-king-patio-garden-view",
      "deluxe-king-balcony-pool-view",
      "family-suite-private-kitchen-balcony-garden-view",
    ].map((slug) => ({ source: `/rooms/${slug}`, destination: "/rooms", permanent: true }));
  },
  experimental: {
    // PGlite (local development database) ships WebAssembly and must not be bundled.
    serverComponentsExternalPackages: ["@electric-sql/pglite"],
  },
};

export default nextConfig;
