import type { NextConfig } from "next";

const securityHeaders = [
  // stops other sites from putting yours inside a frame
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // stops browsers guessing file types
  { key: "X-Content-Type-Options", value: "nosniff" },
  // sends the site name (not the full page) to other sites. YouTube videos need this.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // turns off features you don't use
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // tells browsers to always use https
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // thecanofy.com -> www.thecanofy.com (keeps the page path)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "thecanofy.com" }],
        destination: "https://www.thecanofy.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
