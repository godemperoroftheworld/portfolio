import type { AposFieldChoice } from 'apostrophe';

export const baseColours = [
  { label: 'Base 100', name: 'base-100' },
  { label: 'Base 200', name: 'base-200' },
  { label: 'Base 300', name: 'base-300' }
] as const;

export const semanticColours = [
  { label: 'Primary', name: 'primary' },
  { label: 'Secondary', name: 'secondary' },
  { label: 'Accent', name: 'accent' },
  { label: 'Neutral', name: 'neutral' },
  { label: 'Info', name: 'info' },
  { label: 'Success', name: 'success' },
  { label: 'Warning', name: 'warning' },
  { label: 'Error', name: 'error' }
] as const;

const baseContentColour = {
  label: 'Base content',
  name: 'base-content'
} as const;

interface ColourChoiceOptions {
  suffix?: string;
  labelSuffix?: string;
  includeDefault?: boolean;
  includeBase?: boolean;
  includeContent?: boolean;
  faded?: boolean;
  extraClasses?: (name: string, value: string) => string | string[] | undefined;
}

export function colourChoices(
  prefix: string,
  {
    suffix = '',
    labelSuffix = '',
    includeDefault = true,
    includeBase = true,
    includeContent = false,
    faded = false,
    extraClasses
  }: ColourChoiceOptions = {}
): AposFieldChoice[] {
  const colours: Array<{ label: string; name: string }> = [];

  if (includeBase) {
    colours.push(...baseColours);
  }
  if (includeBase && includeContent) {
    colours.push(baseContentColour);
  }

  for (const { label, name } of semanticColours) {
    colours.push({ label, name });
    if (includeContent) {
      colours.push({ label: `${label} content`, name: `${name}-content` });
    }
  }

  const choice = (label: string, name: string, value: string) => {
    const extra = extraClasses?.(name, value);
    const extraList = Array.isArray(extra) ? extra : [extra];

    return {
      label: `${label}${labelSuffix}`,
      value: [value, ...extraList.filter(Boolean)].join(' ')
    };
  };

  const choices = colours.flatMap(({ label, name }) => {
    const value = `${prefix}-${name}${suffix}`;
    const base = choice(label, name, value);

    return faded
      ? [base, choice(`${label} (faded)`, name, `${value}/70`)]
      : [base];
  });

  return includeDefault
    ? [{ label: 'Default', value: '' }, ...choices]
    : choices;
}
