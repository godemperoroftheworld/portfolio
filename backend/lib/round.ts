import type { AposFieldChoice, AposStyleField } from 'apostrophe';

const rounded: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Box', value: 'rounded-box' },
  { label: 'Field', value: 'rounded-field' },
  { label: 'Selector', value: 'rounded-selector' }
];

const roundedStyle: AposStyleField = {
  type: 'select',
  label: 'Rounding',
  class: true,
  choices: rounded
};

export { rounded, roundedStyle };
