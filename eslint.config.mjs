// import js from "@eslint/js";
// import globals from "globals";
// import tseslint from "typescript-eslint";
// import json from "@eslint/json";
// import { defineConfig } from "eslint/config";

// export default defineConfig([
//   tseslint.configs.recommended,
//   {
//     ignores: ["dist", "node_modules"],
//     files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser }
//   },
//   {
//     ignores: ["dist", "node_modules"], files: ["**/*.json"], plugins: { json }, language: "json/json", extends: ["json/recommended"]
//   },
// ]);
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import json from "@eslint/json";

export default [
  // TypeScript recommended config
  ...tseslint.configs.recommended,

  // JavaScript/TypeScript files configuration
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: {
      "@typescript-eslint": tseslint.plugin,
    },
    languageOptions: {
      globals: {
        ...globals.node, // Use node globals instead of browser for Node.js project
        ...globals.es2021,
      },
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: "./tsconfig.json", // Add this for TypeScript
      },
    },
    rules: {
      // Add any custom rules here
      "@typescript-eslint/no-unused-vars": "off"
    },
  },

  // JSON files configuration
  {
    files: ["**/*.json"],
    plugins: {
      json,
    },
    languageOptions: {
      parser: json.parser,
    },
  },

  // Ignore patterns
  {
    ignores: ["dist/", "node_modules/", "**/*.d.ts"],
  },
];