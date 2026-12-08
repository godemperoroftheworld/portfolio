export interface SocialNetwork {
  value: string;
  label: string;
  icon: string;
}

export const socialNetworks: readonly SocialNetwork[] = [
  { value: 'instagram', label: 'Instagram', icon: 'lucide:instagram' },
  { value: 'facebook', label: 'Facebook', icon: 'lucide:facebook' },
  { value: 'tiktok', label: 'TikTok', icon: 'simple-icons:tiktok' },
  { value: 'x', label: 'X', icon: 'simple-icons:x' },
  { value: 'youtube', label: 'YouTube', icon: 'lucide:youtube' },
  { value: 'threads', label: 'Threads', icon: 'simple-icons:threads' },
  { value: 'pinterest', label: 'Pinterest', icon: 'simple-icons:pinterest' },
  { value: 'spotify', label: 'Spotify', icon: 'simple-icons:spotify' },
  { value: 'linkedin', label: 'LinkedIn', icon: 'lucide:linkedin' },
  { value: 'github', label: 'GitHub', icon: 'simple-icons:github' },
  { value: 'letterboxd', label: 'Letterboxd', icon: 'simple-icons:letterboxd' },
  { value: 'phone', label: 'Phone', icon: 'lucide:phone' },
  { value: 'cv', label: 'CV', icon: 'lucide:file-text' },
  { value: 'email', label: 'Email', icon: 'lucide:mail' },
  { value: 'other', label: 'Other', icon: 'lucide:link' }
] as const;

export function getSocialNetwork(
  value?: string | null
): SocialNetwork | undefined {
  return socialNetworks.find((network) => network.value === value);
}
