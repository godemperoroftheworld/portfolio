export const socialIcons: Record<string, string> = {
  instagram: "ph:instagram-logo-bold",
  facebook: "ph:facebook-logo-bold",
  tiktok: "ph:tiktok-logo-bold",
  x: "ph:x-logo",
  youtube: "ph:youtube-logo",
  threads: "ph:threads-logo",
  pinterest: "ph:pinterest-logo",
  spotify: "ph:spotify-logo",
  email: "ph:envelope-bold",
  other: "ph:link-bold",
};

export function getSocialIcon(network?: string): string {
  return socialIcons[network ?? ""] ?? socialIcons.other;
}
