import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * Client / server boundary rules.
 * Folder layout: see src/client, src/server, src/shared and src/content READMEs.
 */
const noServerImports = {
  group: ["@/server", "@/server/*", "**/server/**"],
  message: "Frontend and shared code must not import backend code from src/server.",
};
const noClientImports = {
  group: ["@/client", "@/client/*", "**/client/**"],
  message: "This layer must not import frontend code from src/client.",
};
const noServerOnlyPackage = {
  name: "server-only",
  message: "'server-only' belongs in src/server only.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // Frontend: never touches the backend.
  {
    files: ["src/client/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { paths: [noServerOnlyPackage], patterns: [noServerImports] },
      ],
    },
  },

  // Shared and content: must be safe for both sides, so depend on neither.
  {
    files: ["src/shared/**/*.{ts,tsx}", "src/content/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { paths: [noServerOnlyPackage], patterns: [noServerImports, noClientImports] },
      ],
    },
  },

  // Backend: never imports UI code.
  {
    files: ["src/server/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [noClientImports] }],
    },
  },

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
