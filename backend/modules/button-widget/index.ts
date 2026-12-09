import type {
  AposFieldChoice,
  AposStyleField,
  ModuleDefinition
} from 'apostrophe';
import { link } from '../../lib/fields/link.ts';
import {
  animationStyles,
  appearanceStyles,
  hoverStyles,
  layerStyles,
  marginStyles
} from '../../lib/styles/index.ts';
import { colourChoices } from '../../lib/util/colour.ts';
import { scaleChoices } from '../../lib/util/scale.ts';

const buttonColour: AposFieldChoice[] = colourChoices('btn', {
  includeBase: false
});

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
        def: '',
        choices: buttonColour
      },
      variant: {
        type: 'select',
        label: 'Variant',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Outline', value: 'btn-outline' },
          { label: 'Ghost', value: 'btn-ghost' },
          { label: 'Soft', value: 'btn-soft' },
          { label: 'Dash', value: 'btn-dash' },
          { label: 'Link', value: 'btn-link' }
        ]
      },
      size: {
        type: 'select',
        label: 'Size',
        class: true,
        def: '',
        choices: scaleChoices({
          xs: 'btn-xs',
          sm: 'btn-sm',
          md: 'btn-md',
          lg: 'btn-lg',
          xl: 'btn-xl'
        })
      },
      shape: {
        type: 'select',
        label: 'Shape',
        class: true,
        def: '',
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
      ...link,
      linkType: {
        ...link.linkType,
        required: true
      },
      _linkPage: {
        ...link._linkPage,
        requiredIf: { linkType: 'page' }
      },
      _linkFile: {
        ...link._linkFile,
        requiredIf: { linkType: 'file' }
      },
      linkUrl: {
        ...link.linkUrl,
        requiredIf: { linkType: 'url' }
      }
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
      animation: animationStyles,
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
