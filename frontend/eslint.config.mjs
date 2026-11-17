import astro from "eslint-plugin-astro";
import eslintJS from "@eslint/js";
import tseslint from "typescript-eslint";
import tailwindcss from "eslint-plugin-better-tailwindcss";
import configPrettier from "eslint-config-prettier";
import { globalIgnores } from "eslint/config";

export default [
  globalIgnores([
    "dist/**/*",
    ".astro/**/*",
    "node_modules/**/*",
    "astro.config.mjs",
  ]),
  eslintJS.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs["jsx-a11y-recommended"],
  tailwindcss.configs.recommended,
  {
    files: ["**/*.astro"],
    settings: {
      "better-tailwindcss": {
        entryPoint: "src/styles/main.css",
      },
    },
    rules: {
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
      "better-tailwindcss/no-unknown-classes": "off",
    },
  },
  {
    files: ["src/components/ImageGallery.astro"],
    rules: {
      "astro/jsx-a11y/no-noninteractive-element-interactions": "off",
    },
  },
  configPrettier,
];
