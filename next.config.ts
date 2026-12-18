import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['sample-lib-design-system'],
  // React Lab 재구성 전 주소를 /samples 아래 새 주소로 보낸다
  async redirects() {
    return [
      { source: '/backoffice/:path*', destination: '/samples/backoffice/:path*', permanent: false },
      { source: '/dsp', destination: '/samples/dsp', permanent: false },
      { source: '/app-channel/:path*', destination: '/samples/app-channel/:path*', permanent: false },
    ];
  },
};

export default nextConfig;
