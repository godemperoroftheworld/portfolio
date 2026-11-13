import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../../lib/block/area.ts';

export default {
  options: {
    label: 'Home Page'
  },
  fields: {
    add: {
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
        fields: ['title', 'main']
      }
    }
  }
} satisfies ModuleDefinition;
