import type { ModuleDefinition } from 'apostrophe';
import { link } from '../../lib/fields/link.ts';
import {
  animationStyles,
  appearanceStyles,
  fontStyle,
  fontWeightStyle,
  groupStyles,
  marginStyles,
  shadowColorStyle,
  shadowStyle,
  textSizeStyle,
  widthsStyle
} from '../../lib/styles/index.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'labeled-text-icon': 'LabelOutline'
  },
  options: {
    label: 'Labeled Text',
    icon: 'labeled-text-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      text: {
        type: 'string',
        label: 'Text',
        required: true
      },
      label: {
        type: 'string',
        label: 'Label',
        required: true
      },
      ...link
    },
    group: {
      content: {
        label: 'Content',
        fields: ['text', 'label']
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', '_linkFile', 'linkUrl', 'linkTarget']
      }
    }
  },
  styles: {
    add: {
      typography: groupStyles('Typography', {
        font: fontStyle,
        weight: fontWeightStyle,
        size: textSizeStyle,
        italic: {
          type: 'boolean',
          label: 'Italic',
          class: 'italic',
          def: true
        }
      }),
      margin: marginStyles,
      widthsStyle,
      shadow: groupStyles('Shadow', {
        shadowStyle,
        shadowColorStyle
      }),
      appearance: appearanceStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
