import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   turbopack: {
    root: __dirname,
  },
   images: {
    domains: ["images.unsplash.com"],
  },
};

export default nextConfig;

// const nextConfig = {
//   turbopack: {
//     root: __dirname,
//   },
// };

// module.exports = nextConfig;