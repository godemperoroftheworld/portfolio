import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import { groupStyles } from '../../lib/styles/index.ts';
import { colourChoices } from '../../lib/util/colour.ts';

const separatorStyles: AposStyleField = groupStyles('Separator', {
  size: {
    type: 'select',
    label: 'Size',
    class: true,
    def: 'border-b',
    choices: [
      { label: '1px', value: 'border-b' },
      { label: '2px', value: 'border-b-2' },
      { label: '4px', value: 'border-b-4' },
      { label: '8px', value: 'border-b-8' }
    ]
  },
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
