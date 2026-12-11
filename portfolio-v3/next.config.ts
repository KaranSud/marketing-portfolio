import type { NextConfig } from "next";

// Speed: fewer image widths (shorter srcsets, fewer variants to cache), WebP (fast to encode), and long
// browser caching for the media in public/ so repeat visits load from disk.
const media = "public, max-age=2592000, stale-while-revalidate=86400";
const vercelConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 200, 256, 384],
    qualities: [75, 85],
    minimumCacheTTL: 2592000,
  },
  // Every page is prebuilt and public/ is served by the CDN, but lib/imageSize and lib/posts read public/ at
  // build time, so file tracing packed all the media into each server function (past Vercel's 250 MB cap).
  // Keep only the photo the share-image routes read.
  outputFileTracingExcludes: { "*": ["public/**"] },
  outputFileTracingIncludes: { "*": ["public/karan.jpg"] },
  async headers() {
    return ["/Results/:path*", "/Logos/:path*", "/karan.jpg"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: media }],
    }));
  },
};

// Cloudflare Pages (CF_STATIC=1, set by tasks/v3/workflows/golive-cf.sh): every page is prebuilt into ./out, images
// are pre-made AVIF files from scripts/build-images.mjs, and cache headers live in public/_headers.
const cloudflareConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 200, 256, 384],
    qualities: [75, 85],
  },
};

const nextConfig = process.env.CF_STATIC ? cloudflareConfig : vercelConfig;

// Locally, pin the workspace root so a stray lockfile in a parent directory
// isn't inferred as the root. On Vercel we must NOT set this: the platform
// forces `outputFileTracingRoot` to the repo root, and a mismatching
// `turbopack.root` breaks the "Deploying outputs" step on subfolder builds.
if (!process.env.VERCEL) {
  nextConfig.turbopack = { root: __dirname };
}

export default nextConfig;
