import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { colourChoices } from '../../util/colour.ts';

const borderWidths: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: '1px', value: 'border' },
  { label: '2px', value: 'border-2' },
  { label: '4px', value: 'border-4' }
];

const borderColours: AposFieldChoice[] = colourChoices('border', {
  includeContent: true
});

const borderStyle: AposStyleField = {
  type: 'object',
  label: 'Border',
  options: {
    flat: true
  },
  fields: {
    add: {
      width: {
        type: 'select',
        label: 'Width',
        class: true,
        def: '',
        choices: borderWidths
      },
      colour: {
        type: 'select',
        label: 'Colour',
        class: true,
        def: '',
        choices: borderColours
      }
    }
  }
};

export { borderStyle, borderColours };
