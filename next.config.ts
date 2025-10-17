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
  async redirects() {
    return [
      // Opportunities routes
      {
        source: "/opportunities",
        destination: "/oportunidades",
        permanent: true,
      },
      {
        source: "/opportunities/:id",
        destination: "/oportunidades/:id",
        permanent: true,
      },
      // Profile routes
      {
        source: "/profile/:path*",
        destination: "/perfil/:path*",
        permanent: true,
      },
      // Company dashboard routes
      {
        source: "/dashboard/company",
        destination: "/dashboard/empresa",
        permanent: true,
      },
      {
        source: "/dashboard/company/:path*",
        destination: "/dashboard/empresa/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
