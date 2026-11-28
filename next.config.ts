import type { NextConfig } from "next";

/**
 * GitHub Pages sirve el sitio en /Mi_portafolio, así que el build de
 * producción define NEXT_PUBLIC_BASE_PATH (ver .github/workflows/deploy.yml).
 * En desarrollo local queda vacío y el sitio corre en la raíz.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
