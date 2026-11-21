import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { colourChoices } from '../../util/colour.ts';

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
        type: 'boolean',
        label: 'Enabled',
        class: 'border',
        def: false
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
