import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../lib/area.ts';
import {
  animationStyles,
  appearanceStyles,
  backgroundColour,
  backgroundOpacity,
  backgroundStyles,
  layerStyles,
  marginStyles
} from '../../lib/styles/index.ts';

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
      id: {
        type: 'string',
        label: 'ID',
        help: 'Anchor ID for in-page navigation to this section.'
      },
      fixedHeight: {
        type: 'boolean',
        label: 'Fixed height',
        def: false
      },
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
