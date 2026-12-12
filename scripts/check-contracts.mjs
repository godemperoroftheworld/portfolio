#!/usr/bin/env node
import { readFileSync } from "node:fs";

const OBJECT_KEY = /^\s*(?:"([^"]+)"|'([^']+)'|([\w$-]+))\s*:/gm;

function read(file) {
  return readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
}
function objectKeys(source) {
  return new Set(
    [...source.matchAll(OBJECT_KEY)].map(
      (match) => match[1] ?? match[2] ?? match[3],
    ),
  );
}
function compare(name, backend, frontend) {
  const missing = [...backend].filter((key) => !frontend.has(key));
  const extra = [...frontend].filter((key) => !backend.has(key));

  if (!missing.length && !extra.length) {
    console.log(`✔ ${name} (${backend.size})`);
    return;
  }

  console.error(`✖ ${name}`);
  if (missing.length) {
    console.error(`  missing in frontend: ${missing.join(", ")}`);
  }
  if (extra.length) {
    console.error(`  extra in frontend: ${extra.join(", ")}`);
  }
  process.exitCode = 1;
}

// #region Widgets
const backendWidgets = objectKeys(read("backend/lib/area.ts"));
const frontendWidgets = objectKeys(read("frontend/src/widgets/index.ts"));

// Rendered by the layout widget, not added directly to an area.
const NESTED_WIDGETS = ["@apostrophecms/layout-column"];
for (const widget of NESTED_WIDGETS) frontendWidgets.delete(widget);

compare("Widgets", backendWidgets, frontendWidgets);
// #endregion

// #region Page types
const PAGE_TYPE_NAME = /name:\s*['"]([^'"]+)['"]/g;

const backendPages = new Set(
  [
    ...read("backend/modules/@apostrophecms/page/index.ts").matchAll(
      PAGE_TYPE_NAME,
    ),
  ].map((match) => match[1]),
);
const frontendPages = objectKeys(read("frontend/src/templates/index.ts"));

// Handle blog edge case
const normalizedFrontendPages = new Set(
  [...frontendPages].map((key) => key.replace(/:(?:index|show)$/, "")),
);
compare("Page types", backendPages, normalizedFrontendPages);
// #endregion

// #region Theme tokens
const THEME_TOKEN = /["'](--[a-z0-9-]+)["']/g;

function themeTokens(source) {
  return new Set([...source.matchAll(THEME_TOKEN)].map((match) => match[1]));
}

const backendTheme = themeTokens(
  read("backend/modules/theme-editor/lib/theme.ts"),
);
const frontendTheme = themeTokens(read("frontend/src/utils/theme.ts"));

compare("Theme tokens", backendTheme, frontendTheme);
// #endregion

if (!process.exitCode) {
  console.log("\nAll contracts match.");
}
