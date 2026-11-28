import type { NextConfig } from "next";

/**
 * GitHub Pages sirve el sitio en https://anquiro20.github.io/Mi_portafolio,
 * así que el build de producción usa ese basePath. En `next dev` queda vacío
 * y el sitio corre en la raíz. Se puede sobrescribir con NEXT_PUBLIC_BASE_PATH.
 */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.NODE_ENV === "production" ? "/Mi_portafolio" : "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Expone el basePath a lib/asset.ts para las rutas de /public.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
