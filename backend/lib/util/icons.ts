import { createRequire } from 'node:module';

interface IconifyIcon {
  body: string;
  width?: number;
  height?: number;
}

interface IconifySet {
  icons: Record<string, IconifyIcon>;
  aliases?: Record<string, { parent: string }>;
  width?: number;
  height?: number;
}

export interface LucideIcon {
  name: string;
  body: string;
  width: number;
  height: number;
}

const require = createRequire(import.meta.url);

let cached: IconifySet | null = null;

function set(): IconifySet {
  if (!cached) {
    cached = require('@iconify-json/lucide/icons.json') as IconifySet;
  }
  return cached;
}

function resolve(name: string): IconifyIcon | null {
  const { icons, aliases } = set();
  const direct = icons[name];
  if (direct) {
    return direct;
  }
  const alias = aliases?.[name];
  return alias ? resolve(alias.parent) : null;
}

export function normalizeLucideIconName(value: unknown): string | null {
  if (!value) return null;

  let unwrappedValue;
  if (typeof value === 'object' && 'icon' in value) {
    unwrappedValue = value.icon as string;
  } else if (typeof value === 'string') {
    unwrappedValue = value;
  }

  if (!unwrappedValue) return null;

  return unwrappedValue
    .trim()
    .replace(/^lucide:/, '')
    .toLowerCase();
}

export function hasLucideIcon(name: unknown): name is string {
  return typeof name === 'string' && name.length > 0 && resolve(name) !== null;
}

function getLucideIcon(name: string): LucideIcon | null {
  const icon = resolve(name);
  if (!icon) {
    return null;
  }
  const { width, height } = set();
  return {
    name,
    body: icon.body,
    width: icon.width ?? width ?? 24,
    height: icon.height ?? height ?? 24
  };
}

export function searchLucideIcons(query = '', limit = 200): LucideIcon[] {
  const { icons, aliases } = set();
  const names = [...Object.keys(icons), ...Object.keys(aliases ?? {})];
  const needle = query
    .trim()
    .toLowerCase()
    .replace(/^lucide:/, '');
  const matches = needle
    ? names
        .filter((name) => name.includes(needle))
        .sort((a, b) => {
          const rank = (name: string) =>
            name === needle ? 0 : name.startsWith(needle) ? 1 : 2;
          return rank(a) - rank(b) || a.localeCompare(b);
        })
    : names;
  return matches
    .slice(0, limit)
    .map(getLucideIcon)
    .filter((icon): icon is LucideIcon => icon !== null);
}
