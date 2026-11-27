import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    ".vercel/**",
    ".open-next/**",
    "node_modules/**",
    "next-env.d.ts",
    "bot-platform/**",
    "termux/**",
    // Generated WhatsApp/session artifacts (not source code):
    "sessions/**",
    "engine.log",
    "server/.wwebjs_auth/**",
    "server/.wwebjs_cache/**",
    "server/.sessions/**",
    "server/node_modules/**",
    "server/.env",
  ]),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
]);

export default eslintConfig;
