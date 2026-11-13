import type { AposFieldChoice, AposStyleField } from 'apostrophe';

const colour: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Base content', value: 'text-base-content' },
  { label: 'Base content (faded)', value: 'text-base-content/70' },
  { label: 'Accent content', value: 'text-accent-content' },
  { label: 'Accent content (faded)', value: 'text-accent-content/70' }
];

const colourStyle: AposStyleField = {
  type: 'select',
  label: 'Colour',
  class: true,
  def: '',
  choices: colour
};

export { colour, colourStyle };
