import {
  formatHex,
  modeHsl,
  modeOklch,
  modeRgb,
  parse,
  useMode,
} from "culori/fn";

for (const mode of [modeRgb, modeHsl, modeOklch]) useMode(mode);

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
type SiteTheme = { light: ThemeMode; dark: ThemeMode };

function sanitizeMode(value: unknown): ThemeMode {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  const result: ThemeMode = {};
  for (const [key, raw] of Object.entries(value)) {
    if (!THEME_KEYS.has(key) || typeof raw !== "string") continue;

    const trimmed = raw.trim();
    if (trimmed && trimmed.length <= 120 && SAFE_VALUE.test(trimmed)) {
      result[key] = trimmed;
    }
  }
  return result;
}

function parseSiteTheme(raw?: string): SiteTheme | null {
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    return {
      light: sanitizeMode(parsed.light),
      dark: sanitizeMode(parsed.dark),
    };
  } catch {
    return null;
  }
}

/** Emit CSS overrides for daisyUI's light and dark themes. */
export function getThemeCss(raw?: string): string | undefined {
  const theme = parseSiteTheme(raw);
  if (!theme) return undefined;

  const rules = (["light", "dark"] as const).flatMap((scheme) => {
    const mode = theme[scheme];
    if (!Object.keys(mode).length) return [];

    const declarations = [
      `color-scheme:${scheme}`,
      ...Object.entries(mode).map(([key, value]) => `${key}:${value}`),
    ].join(";");

    return [
      `:root:root[data-theme="${scheme}"]{${declarations}}`,
      `@media (prefers-color-scheme:${scheme}){:root:root:not([data-theme]){${declarations}}}`,
    ];
  });

  return rules.join("") || undefined;
}

// Convert CSS colour to hex string
export function resolveColorToHex(color: string): string | undefined {
  const parsed = parse(color.trim());
  return parsed ? formatHex(parsed).slice(0, 7) : undefined;
}
