import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../../util/scale.ts';

const rounded: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Box', value: 'rounded-box' },
  { label: 'Field', value: 'rounded-field' },
  ...scaleChoices(
    {
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl'
    },
    { includeDefault: false }
  ),
  { label: 'Selector', value: 'rounded-selector' }
];

const roundedStyle: AposStyleField = {
  type: 'select',
  label: 'Rounding',
  class: true,
  def: '',
  choices: rounded
};

export { rounded, roundedStyle };
