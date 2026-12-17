/** @type {import("next").NextConfig} */
const nextConfig = {
  images: {
    // The source artwork is content-hashed by static imports, so optimized
    // WebP derivatives can be cached for repeat visits without stale updates.
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
