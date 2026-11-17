import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        fetch: "readonly",
        Response: "readonly",
      },
    },
  },
];
