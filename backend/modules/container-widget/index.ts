import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../lib/area.ts';
import {
  animationStyles,
  appearanceStyles,
  backgroundStyles,
  layerStyles,
  marginYStyles,
  paddingStyles,
  sizeStyles,
  spacingStyles
} from '../../lib/styles/index.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'container-icon': 'ViewColumnOutline'
  },
  options: {
    label: 'Container',
    icon: 'container-icon',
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
      margin: marginYStyles,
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
