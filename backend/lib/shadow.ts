import type { AposFieldChoice, AposStyleField } from 'apostrophe';

const shadow: AposFieldChoice[] = [
  { label: 'None', value: 'shadow-none' },
  { label: 'Extra small', value: 'shadow-xs' },
  { label: 'Small', value: 'shadow-sm' },
  { label: 'Medium', value: 'shadow-md' },
  { label: 'Large', value: 'shadow-lg' },
  { label: 'Extra large', value: 'shadow-xl' }
];

const shadowStyle: AposStyleField = {
  type: 'select',
  label: 'Shadow',
  class: true,
  choices: shadow
};

const shadowColor: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Base', value: 'shadow-base-200/20' },
  { label: 'Accent', value: 'shadow-accent/20' }
];

const shadowColorStyle: AposStyleField = {
  type: 'select',
  label: 'Shadow colour',
  class: true,
  choices: shadowColor
};

export { shadow, shadowStyle, shadowColor, shadowColorStyle };
