import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old CV address is still shared in places; send it to the current file.
    return [
      {
        source: "/Zohaib_Ahmed_CV.pdf",
        destination: "/Zohaib_Ahmed_Backend_Developer_CV.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
