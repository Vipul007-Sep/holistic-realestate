import type { NextConfig } from "next";

// Project images live in Supabase Storage; allow next/image to optimise them from that host only.
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : null;

const nextConfig: NextConfig = {
  // Admin image uploads go through a server action. Default limit is 1 MB; allow a little over our 4 MB image cap.
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  images: {
    remotePatterns: supabaseHost
      ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/project-media/**" }]
      : [],
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        // Browsers must use https for this site. One day for now; raise to a year once the real domain is live.
        { key: "Strict-Transport-Security", value: "max-age=86400" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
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
