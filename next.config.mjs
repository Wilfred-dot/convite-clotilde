/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/gerador", destination: "/gerador.html" }];
  },
};
