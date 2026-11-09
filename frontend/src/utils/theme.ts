const THEME_KEYS = new Set<string>([
  "--color-base-100",
  "--color-base-200",
  "--color-base-300",
  "--color-base-content",
  "--color-primary",
  "--color-primary-content",
  "--color-secondary",
  "--color-secondary-content",
  "--color-accent",
  "--color-accent-content",
  "--color-neutral",
  "--color-neutral-content",
  "--color-info",
  "--color-info-content",
  "--color-success",
  "--color-success-content",
  "--color-warning",
  "--color-warning-content",
  "--color-error",
  "--color-error-content",
  "--radius-selector",
  "--radius-field",
  "--radius-box",
  "--size-selector",
  "--size-field",
  "--border",
  "--depth",
  "--noise",
]);

// Reject CSS/HTML breakout and comment delimiters.
const SAFE_VALUE = /^(?!.*(?:\/\*|\*\/))[^;{}<>`\\\r\n]+$/;

type ThemeMode = Record<string, string>;

interface SiteTheme {
  light: ThemeMode;
  dark: ThemeMode;
}

function sanitizeMode(value: unknown): ThemeMode {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  const result: ThemeMode = {};

  for (const [key, raw] of Object.entries(value)) {
    if (!THEME_KEYS.has(key) || typeof raw !== "string") {
      continue;
    }

    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 120 || !SAFE_VALUE.test(trimmed)) {
      continue;
    }

    result[key] = trimmed;
  }

  return result;
}

function parseSiteTheme(raw?: string): SiteTheme | null {
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const input = parsed as Record<string, unknown>;
    return {
      light: sanitizeMode(input.light),
      dark: sanitizeMode(input.dark),
    };
  } catch {
    return null;
  }
}

function declarations(mode: ThemeMode, scheme: "light" | "dark"): string {
  return [
    `color-scheme:${scheme}`,
    ...Object.entries(mode).map(([key, value]) => `${key}:${value}`),
  ].join(";");
}

/** Emit CSS overrides for daisyUI's light and dark themes. */
export function getThemeCss(raw?: string): string | undefined {
  const theme = parseSiteTheme(raw);
  if (!theme) {
    return undefined;
  }

  const hasLight = Object.keys(theme.light).length > 0;
  const hasDark = Object.keys(theme.dark).length > 0;
  if (!hasLight && !hasDark) {
    return undefined;
  }

  const rules: string[] = [];

  if (hasLight) {
    const light = declarations(theme.light, "light");
    rules.push(`:root:root[data-theme="light"]{${light}}`);
    rules.push(
      `@media (prefers-color-scheme:light){:root:root:not([data-theme]){${light}}}`,
    );
  }

  if (hasDark) {
    const dark = declarations(theme.dark, "dark");
    rules.push(`:root:root[data-theme="dark"]{${dark}}`);
    rules.push(
      `@media (prefers-color-scheme:dark){:root:root:not([data-theme]){${dark}}}`,
    );
  }

  return rules.join("");
}
