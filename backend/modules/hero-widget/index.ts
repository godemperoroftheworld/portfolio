import type { ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.ts';
import { full } from '../../lib/block/area.ts';
import backgroundStyles, {
  backgroundOpacity,
  backgroundColour
} from '../../lib/block/background.ts';
import {
  appearanceStyles,
  layerStyles,
  marginStyles
} from '../../lib/styles.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'hero-icon': 'ViewCarouselOutline'
  },
  options: {
    label: 'Hero',
    icon: 'hero-icon',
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
      margin: marginStyles,
      appearance: appearanceStyles,
      layer: layerStyles,
      background: backgroundStyles,
      animation: animationStyles,
      overlay: {
        type: 'object',
        label: 'Overlay',
        fields: {
          add: {
            backgroundColour: {
              ...backgroundColour('--overlay-alpha'),
              if: undefined
            },
            backgroundOpacity: {
              ...backgroundOpacity,
              property: '--overlay-alpha'
            }
          }
        }
      }
    }
  }
} satisfies ModuleDefinition;
