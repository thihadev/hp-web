/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "streamcoimg-a.akamaihd.net" }
    ]
  }
};

export default nextConfig;
