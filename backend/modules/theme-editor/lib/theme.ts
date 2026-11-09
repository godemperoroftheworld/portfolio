export type ThemeMode = Record<string, string>;

interface SiteTheme {
  light: ThemeMode;
  dark: ThemeMode;
}

const COLOR_KEYS = [
  '--color-base-100',
  '--color-base-200',
  '--color-base-300',
  '--color-base-content',
  '--color-primary',
  '--color-primary-content',
  '--color-secondary',
  '--color-secondary-content',
  '--color-accent',
  '--color-accent-content',
  '--color-neutral',
  '--color-neutral-content',
  '--color-info',
  '--color-info-content',
  '--color-success',
  '--color-success-content',
  '--color-warning',
  '--color-warning-content',
  '--color-error',
  '--color-error-content'
] as const;

const SHAPE_KEYS = [
  '--radius-selector',
  '--radius-field',
  '--radius-box',
  '--size-selector',
  '--size-field',
  '--border',
  '--depth',
  '--noise'
] as const;

const MODE_KEYS = new Set<string>([...COLOR_KEYS, ...SHAPE_KEYS]);
const RADIUS_KEYS = new Set<string>([
  '--radius-selector',
  '--radius-field',
  '--radius-box'
]);
const SIZE_KEYS = new Set<string>(['--size-selector', '--size-field']);

// Reject CSS/HTML breakout and comment delimiters.
const SAFE_VALUE = /^(?!.*(?:\/\*|\*\/))[^;{}<>`\\\r\n]+$/;
const RADIUS_VALUE = /^(0|0rem|\d*\.?\d+(px|rem|em))$/;
const SIZE_VALUE = /^\d*\.?\d+(px|rem|em)$/;
const FLAG_VALUE = /^(0|1)$/;

function isValidToken(key: string, value: string): boolean {
  if (RADIUS_KEYS.has(key)) {
    return RADIUS_VALUE.test(value);
  }
  if (SIZE_KEYS.has(key) || key === '--border') {
    return SIZE_VALUE.test(value);
  }
  if (key === '--depth' || key === '--noise') {
    return FLAG_VALUE.test(value);
  }
  return true;
}

function sanitizeMode(value: unknown): ThemeMode | null {
  if (value === undefined || value === null) {
    return {};
  }
  if (typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }

  const result: ThemeMode = {};

  for (const [key, raw] of Object.entries(value)) {
    if (!MODE_KEYS.has(key) || typeof raw !== 'string') {
      continue;
    }

    const trimmed = raw.trim();
    if (!trimmed) {
      continue;
    }
    if (
      trimmed.length > 120 ||
      !SAFE_VALUE.test(trimmed) ||
      !isValidToken(key, trimmed)
    ) {
      return null;
    }

    result[key] = trimmed;
  }

  return result;
}

function sanitizeTheme(value: unknown): SiteTheme | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }

  const input = value as Record<string, unknown>;
  const light = sanitizeMode(input.light);
  const dark = sanitizeMode(input.dark);

  if (!light || !dark) {
    return null;
  }

  return { light, dark };
}

export function parseTheme(raw: unknown): SiteTheme | null {
  if (typeof raw !== 'string' || !raw.trim()) {
    return null;
  }
  try {
    return sanitizeTheme(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function isEmptyTheme(theme: SiteTheme): boolean {
  return (
    Object.keys(theme.light).length === 0 &&
    Object.keys(theme.dark).length === 0
  );
}
