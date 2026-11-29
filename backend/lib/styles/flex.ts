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

export const flexItemStyles: AposStyleField = {
  type: 'object',
  label: 'Flex item',
  options: {
    flat: true
  },
  fields: {
    add: {
      flex: {
        type: 'select',
        label: 'Flex',
        property: 'flex',
        def: '0 1 auto',
        choices: [
          { label: 'Auto', value: 'auto' },
          { label: 'Initial', value: '0 1 auto' },
          { label: 'None', value: 'none' },
          { label: '0', value: '0' },
          { label: '1', value: '1' },
          { label: '2', value: '2' }
        ]
      }
    }
  }
};

export default flexLayoutStyles;
