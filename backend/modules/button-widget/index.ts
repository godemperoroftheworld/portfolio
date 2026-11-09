import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.js';
import { link } from '../../lib/link.js';
import {
  appearanceStyles,
  layerStyles,
  marginStyles
} from '../../lib/styles.js';

const buttonStyles: AposStyleField = {
  type: 'object',
  label: 'Button',
  options: {
    flat: true
  },
  fields: {
    add: {
      colour: {
        type: 'select',
        label: 'Colour',
        class: true,
        choices: [
          { label: 'Default', value: '' },
          { label: 'Accent', value: 'btn-accent' }
        ]
      },
      variant: {
        type: 'select',
        label: 'Variant',
        class: true,
        choices: [
          { label: 'Default', value: '' },
          { label: 'Outline', value: 'btn-outline' },
          { label: 'Ghost', value: 'btn-ghost' }
        ]
      },
      size: {
        type: 'select',
        label: 'Size',
        class: true,
        choices: [
          { label: 'Extra small', value: 'btn-xs' },
          { label: 'Small', value: 'btn-sm' },
          { label: 'Medium', value: '' },
          { label: 'Large', value: 'btn-lg' },
          { label: 'Extra large', value: 'btn-xl' }
        ]
      },
      shape: {
        type: 'select',
        label: 'Shape',
        class: true,
        choices: [
          { label: 'Default', value: '' },
          { label: 'Wide', value: 'btn-wide' },
          { label: 'Block', value: 'btn-block' },
          { label: 'Square', value: 'btn-square' },
          { label: 'Circle', value: 'btn-circle' }
        ]
      }
    }
  }
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'button-icon': 'RectangleOutline'
  },
  options: {
    label: 'Button',
    icon: 'button-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      label: {
        type: 'string',
        label: 'Label',
        required: true
      },
      isDisabled: {
        type: 'boolean',
        label: 'Disabled'
      },
      ...link
    },
    group: {
      content: {
        label: 'Button',
        fields: ['label', 'isDisabled']
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', '_linkFile', 'linkUrl', 'linkTarget']
      }
    }
  },
  styles: {
    add: {
      button: buttonStyles,
      margin: marginStyles,
      appearance: appearanceStyles,
      layer: layerStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
