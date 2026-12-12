import js from "@eslint/js";

export default [
  { ignores: ["vendor/**", ".wrangler/**"] },
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        fetch: "readonly",
        Request: "readonly",
        Response: "readonly",
        URL: "readonly",
      },
    },
  },
];
