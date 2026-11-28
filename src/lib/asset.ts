/**
 * Construye la URL de un archivo de /public respetando el basePath de
 * GitHub Pages (/Mi_portafolio) y codificando espacios y acentos.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return `${BASE_PATH}/${encodeURI(clean)}`;
}
