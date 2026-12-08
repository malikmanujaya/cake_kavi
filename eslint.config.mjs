import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Static export: images are pre-sized WebP files served as they are.
  { rules: { "@next/next/no-img-element": "off" } },
  globalIgnores([".next/**", ".next/dev/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
