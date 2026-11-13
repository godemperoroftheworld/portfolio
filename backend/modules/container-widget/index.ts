import type { ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.ts';
import { full } from '../../lib/block/area.ts';
import backgroundStyles from '../../lib/block/background.ts';
import {
  appearanceStyles,
  layerStyles,
  marginYStyles,
  paddingStyles,
  sizeStyles,
  stackStyles
} from '../../lib/styles.ts';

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
