import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../lib/block/area.ts';

export default {
  extend: '@apostrophecms/page-type',
  options: {
    label: 'Default Page'
  },
  fields: {
    add: {
      topMargin: {
        type: 'boolean',
        label: 'Top Margin',
        default: true,
        help: 'Adds spacing above the first widget on the page.'
      },
      main: {
        type: 'area',
        options: {
          widgets: full
        }
      }
    },
    group: {
      basics: {
        label: 'Basics',
        fields: ['title', 'topMargin', 'main']
      }
    }
  }
} satisfies ModuleDefinition;
