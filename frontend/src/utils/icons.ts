import { getIconData, iconToSVG, replaceIDs } from "@iconify/utils";
import icons from "virtual:astro-icon";

export const DEFAULT_ICON = "lucide:heart";

type IconifyCollection = Parameters<typeof getIconData>[0];

export type IconSvg = Pick<ReturnType<typeof iconToSVG>, "body" | "attributes">;

export function getIconName(value?: string | null): string {
  return value?.trim().toLowerCase() ?? DEFAULT_ICON;
}

export function getIconLabel(value?: string | null): string {
  const name = getIconName(value);
  return name
    .slice(name.indexOf(":") + 1)
    .split(/[-_]/g) // Split by - or _
    .map((str) => str[0].toUpperCase() + str.slice(1)) // Capitalize each word
    .join(" ") // Join with space
    .replace("dot", "."); // dot -> .
}

// Util to server render icon before passing to vue component
export function getIconSvg(value?: string | null): IconSvg | null {
  const name = getIconName(value);
  const separator = name.indexOf(":");
  const prefix = separator === -1 ? "local" : name.slice(0, separator);
  const iconName = separator === -1 ? name : name.slice(separator + 1);
  const collection = icons[prefix] as IconifyCollection | undefined;
  const data = collection ? getIconData(collection, iconName) : null;

  if (!data) return null;

  const { attributes, body } = iconToSVG(data);

  return {
    attributes,
    body: replaceIDs(body),
  };
}
