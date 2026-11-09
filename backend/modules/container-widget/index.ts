import type { ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.js';
import { full } from '../../lib/area.js';
import backgroundStyles from '../../lib/background.js';
import {
  appearanceStyles,
  layerStyles,
  marginYStyles,
  paddingStyles,
  sizeStyles,
  stackStyles
} from '../../lib/styles.js';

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
      spacing: stackStyles,
      appearance: appearanceStyles,
      layer: layerStyles,
      background: backgroundStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
