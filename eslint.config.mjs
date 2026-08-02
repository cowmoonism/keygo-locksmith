import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".npm-cache/**",
    "node_modules/**",
    "legacy-static/**",
    "js/**",
    "tests/visual-baseline/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
