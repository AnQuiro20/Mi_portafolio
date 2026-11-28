import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Los componentes solo importan contenido desde @/constants, nunca lo definen en línea.
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["../*"], message: "Usa el alias @/ en lugar de rutas relativas hacia arriba." }] },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
]);
