import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.js';
import { link } from '../../lib/link.js';
import { marginStyles, layerStyles } from '../../lib/styles.js';
import { colourStyle } from '../../lib/colour.js';
import { scaleChoices } from '../../lib/scale.js';

const iconSizeStyle: AposStyleField = {
  type: 'select',
  label: 'Size',
  class: true,
  def: 'size-6',
  choices: scaleChoices({
    xs: 'size-4',
    sm: 'size-5',
    md: 'size-6',
    lg: 'size-8',
    xl: 'size-10'
  })
};

const iconStyles: AposStyleField = {
  type: 'object',
  label: 'Icon',
  options: {
    flat: true
  },
  fields: {
    add: {
      size: iconSizeStyle,
      colour: colourStyle
    }
  }
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'icon-icon': 'StarOutline'
  },
  options: {
    label: 'Icon',
    icon: 'icon-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      ...link,
      icon: {
        type: 'lucide-icon',
        label: 'Icon',
        required: true,
        def: 'heart'
      }
    },
    group: {
      content: {
        label: 'Icon',
        fields: ['icon']
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', '_linkFile', 'linkUrl', 'linkTarget']
      }
    }
  },
  styles: {
    add: {
      iconStyle: iconStyles,
      margin: marginStyles,
      layer: layerStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
