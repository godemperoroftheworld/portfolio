import { createRequire } from 'node:module';

interface IconifySet {
  icons: Record<string, {
    body: string;
    width?: number;
    height?: number;
  }>;
  aliases?: Record<string, { parent: string }>;
  width?: number;
  height?: number;
}

interface IconifyIcon {
  set: string
  name: string
}

const ICON_SETS: Record<string, {
  label: string;
  pkg: string;
}> = {
  lucide: {
    label: 'Lucide',
    pkg: '@iconify-json/lucide'
  },
  'simple-icons': {
    label: 'Simple Icons',
    pkg: '@iconify-json/simple-icons'
  }
};

const require = createRequire(import.meta.url);

const iconOptions = Object.entries(ICON_SETS).flatMap(([key, value]) => {
  const { pkg } = value;
  const set: IconifySet = require(`${pkg}/icons.json`);
  return Object.keys(set.icons).map((name) => ({
    set: key,
    name
  }));
}) as readonly IconifyIcon[];

export function hasIconOption(query: string) {
  const needle = query.trim().toLowerCase();
  return iconOptions.some((o) => `${o.set}:${o.name}` === needle);
}

export function searchIcons(query = '', limit = 250): string[] {
  const needle = query.trim().toLowerCase();
  const matches = iconOptions.filter((o) => {
    if (needle.indexOf(':') > -1) {
      const [prefix, ...rest] = needle.split(':');
      return o.set === prefix && rest.join(':').startsWith(o.name);
    }
    return o.set.startsWith(needle) || o.name.startsWith(needle);
  });

  return matches
    .slice(0, limit)
    .map(({ set, name }) => `${set}:${name}`);
}
