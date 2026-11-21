import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import { groupStyles } from '../../lib/styles/index.ts';
import { colourChoices } from '../../lib/util/colour.ts';

const separatorStyles: AposStyleField = groupStyles('Separator', {
  colour: {
    type: 'select',
    label: 'Colour',
    class: true,
    def: 'border-primary',
    choices: colourChoices('border', {
      includeDefault: false,
      includeContent: true,
      faded: true,
    })
  }
});

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'separator-icon': 'Minus'
  },
  options: {
    label: 'Separator',
    icon: 'separator-icon',
    stylesWrapper: false
  },
  fields: {
    add: {}
  },
  styles: {
    add: {
      separator: separatorStyles
    }
  }
} satisfies ModuleDefinition;
