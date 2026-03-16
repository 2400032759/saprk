import type { NextConfig } from "next";

const nextConfig: NextConfig = {
// Enables running Next.js with a Node server (required for dynamic routes)
trailingSlash: true,

images: {
unoptimized: true, // Needed if you host images outside Next.js or static hosting
},
};

export default nextConfig;
