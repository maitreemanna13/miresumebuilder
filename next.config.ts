import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for pdf-parse's worker files to resolve correctly when
  // running inside the Next.js server bundle.
  serverExternalPackages: ["pdf-parse", "@napi-rs/canvas"],
  // templates/shared/fonts.ts loads these .ttf files via a path built at
  // runtime (`${process.cwd()}/public/fonts/...`), which Next's static
  // file tracer can't detect — without this, the font files are missing
  // from the deployed serverless function even though they exist in
  // public/, and @react-pdf/renderer's server-side renderToBuffer (used
  // by /api/export/pdf) throws when it can't read them.
  outputFileTracingIncludes: {
    "/api/export/pdf": ["./public/fonts/**/*"],
  },
  poweredByHeader: false,
  // Old URLs, already indexed and shared, move permanently to the names
  // from the SEO plan. Query strings (?tab=job, ?collection=) carry over.
  async redirects() {
    return [
      { source: "/resume-checker", destination: "/ats-resume-checker", permanent: true },
      { source: "/choose-template", destination: "/resume-templates", permanent: true },
    ];
  },
  // Baseline security headers. A strict Content-Security-Policy is left out
  // deliberately: GoatCounter, Razorpay Checkout, the pdf.js worker and
  // inline JSON-LD would all need allow-listing, and a wrong CSP silently
  // breaks payments or previews — add one only with end-to-end testing.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self \"https://checkout.razorpay.com\" \"https://api.razorpay.com\")" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
