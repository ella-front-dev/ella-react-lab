import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['sample-lib-design-system'],
  // React Lab 재구성 전 주소를 /samples 아래 새 주소로 보낸다
  async redirects() {
    return [
      { source: '/backoffice/:path*', destination: '/samples/backoffice/:path*', permanent: false },
      { source: '/dsp', destination: '/samples/common-ui', permanent: false },
      { source: '/samples/dsp', destination: '/samples/common-ui', permanent: false },
      { source: '/app-channel/inquiry-board', destination: '/samples/mobile-web/company-search', permanent: false },
      { source: '/samples/app-channel/inquiry-board', destination: '/samples/mobile-web/company-search', permanent: false },
      { source: '/app-channel/:path*', destination: '/samples/mobile-web/:path*', permanent: false },
      { source: '/samples/app-channel/:path*', destination: '/samples/mobile-web/:path*', permanent: false },
    ];
  },
};

export default nextConfig;
