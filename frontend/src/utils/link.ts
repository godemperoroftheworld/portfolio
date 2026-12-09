import type { AposLink } from "@apostrophecms/apostrophe-astro/lib/aposPageFetch.js";

type WrappedUrl = { _url?: string };

function getPath(link: AposLink, type: "file" | "page"): string | undefined {
  const file: Array<WrappedUrl> | WrappedUrl | undefined =
    type === "file" ? link._linkFile : link._linkPage;
  return Array.isArray(file) ? file[0]?._url : file?._url;
}

export function getLinkPath(link?: AposLink | null): string {
  switch (link?.linkType) {
    case "page":
      return getPath(link, "page") ?? "#";
    case "file":
      return getPath(link, "file") ?? "#";
    case "url":
      return link.linkUrl || "#";
    default:
      return "#";
  }
}

export function hasLink(link?: AposLink | null): boolean {
  switch (link?.linkType) {
    case "page":
      return Boolean(getPath(link, "page"));
    case "file":
      return Boolean(getPath(link, "file"));
    case "url":
      return Boolean(link.linkUrl);
    default:
      return false;
  }
}

export function opensInNewTab(linkTarget?: string[] | null): boolean {
  return Boolean(linkTarget?.includes("_blank"));
}
