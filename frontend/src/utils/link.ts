export interface AposLink {
  linkType?: "page" | "file" | "url" | string;
  _linkPage?: { _url?: string }[];
  _linkFile?: { _url?: string }[];
  linkUrl?: string;
  linkTarget?: string[];
}

export function getLinkPath(link?: AposLink | null): string {
  switch (link?.linkType) {
    case "page":
      return link._linkPage?.[0]?._url ?? "#";
    case "file":
      return link._linkFile?.[0]?._url ?? "#";
    case "url":
      return link.linkUrl || "#";
    default:
      return "#";
  }
}

export function hasLink(link?: AposLink | null): boolean {
  switch (link?.linkType) {
    case "page":
      return Boolean(link._linkPage?.[0]?._url);
    case "file":
      return Boolean(link._linkFile?.[0]?._url);
    case "url":
      return Boolean(link.linkUrl);
    default:
      return false;
  }
}

export function opensInNewTab(linkTarget?: string[] | null): boolean {
  return Boolean(linkTarget?.includes("_blank"));
}

export interface NavLink extends AposLink {
  label?: string;
  children?: NavLink[];
  [key: string]: any;
}

export interface SocialLink {
  network?: string;
  linkUrl?: string;
}
