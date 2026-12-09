import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import { link } from '../../lib/fields/link.ts';
import {
  animationStyles,
  colourStyle,
  flexItemStyles,
  fontStyle,
  fontWeightStyle,
  hoverStyles,
  layerStyles,
  marginStyles,
  textSizeStyle
} from '../../lib/styles/index.ts';

const typographyStyles: AposStyleField = {
  type: 'object',
  label: 'Typography',
  options: {
    flat: true
  },
  fields: {
    add: {
      font: fontStyle,
      weight: fontWeightStyle,
      size: textSizeStyle,
      align: {
        type: 'select',
        label: 'Text align',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Left', value: 'text-left mr-auto' },
          { label: 'Center', value: 'text-center mx-auto' },
          { label: 'Right', value: 'text-right ml-auto' }
        ]
      },
      colour: colourStyle,
      opacity: {
        type: 'range',
        label: 'Opacity',
        min: 0,
        max: 100,
        def: 100,
        property: 'opacity',
        unit: '%'
      }
    }
  }
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'text-icon': 'FormatTitle'
  },
  options: {
    label: 'Text',
    icon: 'text-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      text: {
        type: 'string',
        label: 'Text',
        required: true
      },
      ...link
    },
    group: {
      content: {
        label: 'Text',
        fields: ['text']
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', '_linkFile', 'linkUrl', 'linkTarget']
      }
    }
  },
  styles: {
    add: {
      typography: typographyStyles,
      flexItem: flexItemStyles,
      margin: marginStyles,
      layer: layerStyles,
      animation: animationStyles,
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
