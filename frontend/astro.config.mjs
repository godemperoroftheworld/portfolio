import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import apostropheIntegration from "@apostrophecms/apostrophe-astro";
import node from "@astrojs/node";
import icon from "astro-icon";
import { fileURLToPath } from "node:url";
import cloudflare from "@astrojs/cloudflare";
import { loadEnv } from "vite";
import vue from "@astrojs/vue";

const { APOS_BUILD, APOS_HOST, APOS_EXTERNAL_FRONT_KEY } = loadEnv(
  process.env.NODE_ENV || "development",
  process.cwd(),
  "",
);

process.env.APOS_HOST = process.env.APOS_HOST || APOS_HOST;
process.env.APOS_EXTERNAL_FRONT_KEY =
  process.env.APOS_EXTERNAL_FRONT_KEY || APOS_EXTERNAL_FRONT_KEY;

const isStatic = APOS_BUILD === "static";
const isWorker = APOS_BUILD === "worker";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));
const rootDir = fileURLToPath(new URL("..", import.meta.url));

export default defineConfig({
  output: isStatic ? "static" : "server",
  trailingSlash: "never",
  adapter: isStatic
    ? undefined
    : isWorker
      ? cloudflare()
      : node({ mode: "standalone" }),
  vite: {
    plugins: [tailwindcss()],
    environments: {
      prerender: {
        resolve: {
          noExternal: ["cookie"],
        },
      },
    },
    resolve: {
      dedupe: ["vue"],
      alias: [
        { find: /^@src\//, replacement: `${srcDir}/` },
        { find: /^@root\//, replacement: `${rootDir}/` },
      ],
    },
    ssr: {
      noExternal: ["@apostrophecms/apostrophe-astro"],
      external: ["@waline/client", "@waline/client/component"],
    },
    optimizeDeps: { exclude: ["maplibre-gl"] },
  },
  integrations: [
    icon(),
    vue(),
    apostropheIntegration({
      aposHost: APOS_HOST,
      widgetsMapping: "./src/widgets",
      templatesMapping: "./src/templates",
      excludeRequestHeaders: ["host"],
      includeResponseHeaders: [
        "content-security-policy",
        "strict-transport-security",
        "x-frame-options",
        "referrer-policy",
        "cache-control",
      ],
    }),
  ],
});
