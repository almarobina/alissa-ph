/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lumang URLs (bago ang /japanese/...) → bagong URLs, para hindi masira ang mga lumang link.
  async redirects() {
    return [
      { source: "/hiragana", destination: "/japanese/hiragana", permanent: true },
      { source: "/katakana", destination: "/japanese/katakana", permanent: true },
      { source: "/usapan", destination: "/japanese/usapan", permanent: true },
    ];
  },
};

export default nextConfig;
