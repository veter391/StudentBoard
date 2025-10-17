import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //output: "standalone", // Disabled to allow dynamic rendering
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "*.supabase.in",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
