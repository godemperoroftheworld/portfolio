import type { AposFieldChoice } from 'apostrophe';

export type Scale = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const labels: Record<Scale, string> = {
  xs: 'Extra small',
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
  xl: 'Extra large'
};

export function scaleChoices(
  classes: Record<Scale, string>
): AposFieldChoice[] {
  return [
    { label: 'Default', value: '' },
    ...(Object.keys(labels) as Scale[]).map((scale) => ({
      label: labels[scale],
      value: classes[scale]
    }))
  ];
}
