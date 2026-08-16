/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Body/exam logos are supplied by Abhi from arbitrary official sources —
    // the hostname isn't known ahead of time, so allow any HTTPS host
    // rather than hardcoding a domain list that would need constant upkeep.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
