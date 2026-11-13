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
  classes: Partial<Record<Scale, string>>,
  { includeDefault = true }: { includeDefault?: boolean } = {}
): AposFieldChoice[] {
  const choices = (Object.keys(labels) as Scale[])
    .filter((scale) => classes[scale] !== undefined)
    .map((scale) => ({
      label: labels[scale],
      value: classes[scale] as string
    }));

  return includeDefault
    ? [{ label: 'Default', value: '' }, ...choices]
    : choices;
}
