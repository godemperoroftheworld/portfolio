#!/usr/bin/env node
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const MODULES_PATH = "backend/modules";
const STYLES_PATH = "backend/lib/styles/index.ts";
const SAFELIST_PATH = "frontend/src/styles/safelist.generated.txt";
const GENERATED_FILE = path.join(ROOT, SAFELIST_PATH);

// Backend style files are TypeScript; Node strips their types at runtime.
const importTs = (file) => import(pathToFileURL(path.join(ROOT, file)).href);

// Style choice values may contain several space-separated utility classes.
function addClassNames(classNames, value) {
  if (typeof value !== "string") return;

  for (const name of value.trim().split(/\s+/)) {
    if (name) classNames.add(name);
  }
}

// Classes come from `class: true` choices, defaults, or fixed `class` strings.
function collectClassNames(field, classNames) {
  if (!field || typeof field !== "object" || Array.isArray(field)) return;

  if (field.class === true) {
    addClassNames(classNames, field.def);
    for (const choice of field.choices ?? []) {
      addClassNames(classNames, choice?.value);
    }
  } else if (typeof field.class === "string") {
    addClassNames(classNames, field.class);
  }

  for (const child of Object.values(field.fields?.add ?? {})) {
    collectClassNames(child, classNames);
  }
}

// Widget-specific styles
async function collectModuleStyles(classNames, prefixedClassNames) {
  for (const file of await readdir(path.join(ROOT, MODULES_PATH), {
    recursive: true,
  })) {
    if (!file.endsWith("index.ts")) continue;

    const module = await importTs(path.join(MODULES_PATH, file));
    const moduleClassNames = new Set();
    for (const field of Object.values(module.default?.styles?.add ?? {})) {
      collectClassNames(field, moduleClassNames);
    }
    for (const className of moduleClassNames) {
      classNames.add(className);
    }

    const schemaClassNames = new Set();
    for (const field of Object.values(module.default?.fields?.add ?? {})) {
      collectClassNames(field, schemaClassNames);
    }
    for (const className of schemaClassNames) {
      classNames.add(className);
    }

    // Card styles are forwarded from the wrapper to the inner `.card`.
    if (file.startsWith(`card-widget${path.sep}`)) {
      for (const className of moduleClassNames) {
        prefixedClassNames.add(`[&_>_.card]:${className}`);
      }
    }
  }
}

const classNames = new Set();
const prefixedClassNames = new Set();

// Shared styles
const stylesModule = await importTs(STYLES_PATH);
for (const value of Object.values(stylesModule)) {
  collectClassNames(value, classNames);
}

await collectModuleStyles(classNames, prefixedClassNames);

// Tailwind scans this file through `@source` in main.css.
const output = `${[...classNames, ...prefixedClassNames].sort().join("\n")}\n`;

// Fail when generated file is out of date
if (process.argv.includes("--check")) {
  const current = await readFile(GENERATED_FILE, "utf8").catch(() => "");
  if (current !== output) {
    console.error("✖ Generated safelist is out of date. Run `yarn safelist`.");
    process.exitCode = 1;
  } else {
    console.log(`✔ Safelist (${classNames.size} classes)`);
  }
} else {
  await writeFile(GENERATED_FILE, output);
  console.log(`Wrote ${classNames.size} classes to ${SAFELIST_PATH}`);
}
