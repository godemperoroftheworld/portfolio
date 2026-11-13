import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.ts';
import { link } from '../../lib/link.ts';
import { marginStyles, layerStyles } from '../../lib/styles.ts';
import { colourStyle } from '../../lib/colour.ts';
import { scaleChoices } from '../../lib/util/scale.ts';

const typographyStyles: AposStyleField = {
  type: 'object',
  label: 'Typography',
  options: {
    flat: true
  },
  fields: {
    add: {
      font: {
        type: 'select',
        label: 'Font',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Heading', value: 'font-heading' },
          { label: 'Body', value: 'font-body' },
          { label: 'Accent', value: 'font-accent' },
          { label: 'Monospace', value: 'font-mono' }
        ]
      },
      size: {
        type: 'select',
        label: 'Size',
        class: true,
        def: '',
        choices: scaleChoices({
          xs: 'text-sm sm:text-base',
          sm: 'text-base sm:text-lg',
          md: 'text-lg sm:text-xl',
          lg: 'text-3xl sm:text-4xl lg:text-5xl',
          xl: 'text-4xl sm:text-5xl lg:text-6xl'
        })
      },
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
      margin: marginStyles,
      layer: layerStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
