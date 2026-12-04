/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // builds plain HTML/CSS/JS into out/ for Hostinger
  trailingSlash: true, // /shop/ -> out/shop/index.html, works on any web host
  images: { unoptimized: true },
};

export default nextConfig;
