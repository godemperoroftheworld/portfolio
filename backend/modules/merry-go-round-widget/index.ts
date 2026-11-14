import type { ModuleDefinition } from 'apostrophe';
import {
  animationStyles,
  marginStyles,
  sizeStyles
} from '../../lib/styles/index.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'merry-go-round-icon': 'ViewCarouselOutline'
  },
  options: {
    label: 'Merry-go-round',
    icon: 'merry-go-round-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      images: {
        type: 'area',
        label: 'Slides',
        options: {
          widgets: {
            '@apostrophecms/image': {},
            icon: {}
          }
        }
      },
      speed: {
        type: 'select',
        label: 'Speed',
        choices: [
          { label: 'Slow', value: 'slow' },
          { label: 'Medium', value: 'medium' },
          { label: 'Fast', value: 'fast' }
        ],
        def: 'medium'
      },
      direction: {
        type: 'select',
        label: 'Direction',
        choices: [
          { label: 'Forward', value: 'forward' },
          { label: 'Backward', value: 'backward' }
        ],
        def: 'forward'
      },
      pauseOnHover: {
        type: 'boolean',
        label: 'Pause on hover',
        def: true
      },
      slideSize: {
        type: 'select',
        label: 'Slide width',
        choices: [
          { label: 'Responsive', value: 'responsive' },
          { label: 'Small', value: 'small' },
          { label: 'Medium', value: 'medium' },
          { label: 'Large', value: 'large' },
          { label: 'Extra large', value: 'extra-large' }
        ],
        def: 'responsive'
      }
    },
    group: {
      images: {
        label: 'Slides',
        fields: ['images']
      },
      display: {
        label: 'Display',
        fields: ['slideSize']
      },
      behaviour: {
        label: 'Behaviour',
        fields: ['speed', 'direction', 'pauseOnHover']
      }
    }
  },
  styles: {
    add: {
      margin: marginStyles,
      size: sizeStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
