import type { ModuleDefinition } from 'apostrophe';
import {
  animationStyles,
  flexItemStyles,
  marginStyles,
  sizeStyles
} from '../../lib/styles/index.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'carousel-icon': 'ViewCarouselOutline'
  },
  options: {
    label: 'Carousel',
    icon: 'carousel-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      cards: {
        type: 'area',
        label: 'Cards',
        options: {
          widgets: {
            card: {}
          }
        }
      },
      align: {
        type: 'select',
        label: 'Alignment',
        help: 'How the snapped slide aligns within the carousel.',
        choices: [
          { label: 'Start', value: 'start' },
          { label: 'Centre', value: 'center' },
          { label: 'End', value: 'end' }
        ],
        def: 'start'
      },
      containScroll: {
        type: 'select',
        label: 'Contain scroll',
        help: 'Trim or keep edge snap points, or allow extra scroll at the edges.',
        choices: [
          { label: 'Trim snaps', value: 'trimSnaps' },
          { label: 'Keep snaps', value: 'keepSnaps' },
          { label: 'Allow extra scroll', value: 'false' }
        ],
        def: 'trimSnaps'
      },
      startAt: {
        type: 'select',
        label: 'Start at',
        help: 'Which card is centred when the carousel first loads.',
        choices: [
          { label: 'First', value: 'first' },
          { label: 'Middle', value: 'middle' },
          { label: 'Last', value: 'last' }
        ],
        def: 'first'
      }
    },
    group: {
      cards: {
        label: 'Cards',
        fields: ['cards']
      },
      behaviour: {
        label: 'Behaviour',
        fields: ['align', 'containScroll', 'startAt']
      }
    }
  },
  styles: {
    add: {
      size: sizeStyles,
      flexItem: flexItemStyles,
      margin: marginStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
