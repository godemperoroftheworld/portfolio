import type { AposFieldChoice, AposStyleField } from 'apostrophe';

const directions: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Row', value: 'row' },
  { label: 'Row reverse', value: 'row-reverse' },
  { label: 'Column', value: 'column' },
  { label: 'Column reverse', value: 'column-reverse' }
];

const wraps: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Wrap', value: 'wrap' },
  { label: 'No wrap', value: 'nowrap' },
  { label: 'Wrap reverse', value: 'wrap-reverse' }
];

const justifyChoices: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Start', value: 'flex-start' },
  { label: 'End', value: 'flex-end' },
  { label: 'Centre', value: 'center' },
  { label: 'Between', value: 'space-between' },
  { label: 'Around', value: 'space-around' },
  { label: 'Evenly', value: 'space-evenly' }
];

const alignChoices: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Start', value: 'flex-start' },
  { label: 'End', value: 'flex-end' },
  { label: 'Centre', value: 'center' },
  { label: 'Baseline', value: 'baseline' },
  { label: 'Stretch', value: 'stretch' }
];

const flexLayoutStyles: AposStyleField = {
  type: 'object',
  label: 'Layout',
  options: {
    flat: true
  },
  fields: {
    add: {
      direction: {
        type: 'select',
        label: 'Direction',
        property: 'flex-direction',
        def: '',
        choices: directions
      },
      wrap: {
        type: 'select',
        label: 'Wrap',
        property: 'flex-wrap',
        def: '',
        choices: wraps
      },
      justify: {
        type: 'select',
        label: 'Justify content',
        property: 'justify-content',
        def: '',
        choices: justifyChoices
      },
      align: {
        type: 'select',
        label: 'Align items',
        property: 'align-items',
        def: '',
        choices: alignChoices
      }
    }
  }
};

export default flexLayoutStyles;
