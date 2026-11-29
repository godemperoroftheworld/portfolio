import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../lib/area.ts';
import {
  animationStyles,
  appearanceStyles,
  backgroundStyles,
  flexBoxStyles,
  flexItemStyles,
  layerStyles,
  marginStyles,
  paddingStyles,
  sizeStyles,
  spacingStyles
} from '../../lib/styles/index.ts';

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
      layout: flexBoxStyles,
      flexItem: flexItemStyles,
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
