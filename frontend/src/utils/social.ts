export const socialIcons: Record<string, string> = {
  instagram: "simple-icons:instagram",
  facebook: "simple-icons:facebook",
  tiktok: "simple-icons:tiktok",
  x: "simple-icons:x",
  youtube: "simple-icons:youtube",
  threads: "simple-icons:threads",
  pinterest: "simple-icons:pinterest",
  spotify: "simple-icons:spotify",
  email: "lucide:mail",
  other: "lucide:link",
};

export function getSocialIcon(network?: string): string {
  return socialIcons[network ?? ""] ?? socialIcons.other;
}
