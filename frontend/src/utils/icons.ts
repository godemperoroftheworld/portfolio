export const DEFAULT_ICON = 'lucide:heart';

export function getIconName(value?: string | null): string {
  return value?.trim().toLowerCase() ?? DEFAULT_ICON;
}

export function getIconLabel(value?: string | null): string {
  const name = getIconName(value);
  return name.slice(name.indexOf(":") + 1).replace(/[-_]/g, " ");
}
