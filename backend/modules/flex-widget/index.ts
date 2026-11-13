import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import { full } from '../../lib/area.ts';
import {
  animationStyles,
  appearanceStyles,
  backgroundStyles,
  layerStyles,
  marginStyles,
  paddingStyles,
  sizeStyles,
  spacingStyles
} from '../../lib/styles/index.ts';

const layoutStyles: AposStyleField = {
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
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Row', value: 'flex-row' },
          { label: 'Row reverse', value: 'flex-row-reverse' },
          { label: 'Column', value: 'flex-col' },
          { label: 'Column reverse', value: 'flex-col-reverse' }
        ]
      },
      wrap: {
        type: 'select',
        label: 'Wrap',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Wrap', value: 'flex-wrap' },
          { label: 'No wrap', value: 'flex-nowrap' },
          { label: 'Wrap reverse', value: 'flex-wrap-reverse' }
        ]
      },
      justify: {
        type: 'select',
        label: 'Justify content',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Start', value: 'justify-start' },
          { label: 'End', value: 'justify-end' },
          { label: 'Centre', value: 'justify-center' },
          { label: 'Between', value: 'justify-between' },
          { label: 'Around', value: 'justify-around' },
          { label: 'Evenly', value: 'justify-evenly' }
        ]
      },
      align: {
        type: 'select',
        label: 'Align items',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Start', value: 'items-start' },
          { label: 'End', value: 'items-end' },
          { label: 'Centre', value: 'items-center' },
          { label: 'Baseline', value: 'items-baseline' },
          { label: 'Stretch', value: 'items-stretch' }
        ]
      }
    }
  }
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'flex-icon': 'ViewWeekOutline'
  },
  options: {
    label: 'Flex',
    icon: 'flex-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      content: {
        type: 'area',
        label: 'Content',
        options: {
          widgets: full
        }
      }
    }
  },
  styles: {
    add: {
      layout: layoutStyles,
      margin: marginStyles,
      padding: paddingStyles,
      size: sizeStyles,
      spacing: spacingStyles,
      appearance: appearanceStyles,
      layer: layerStyles,
      background: backgroundStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
