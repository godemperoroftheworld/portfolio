import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../../lib/area.ts';
import { navLinkFields } from '../../../lib/fields/nav-links.ts';

export default {
  options: {
    label: 'Home Page'
  },
  fields: {
    add: {
      navbarLinks: {
        type: 'array',
        label: 'Navbar Links',
        help: 'Override the global navigation links on this page. Leave empty to use the global links.',
        min: 0,
        max: 10,
        fields: {
          add: navLinkFields
        }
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
        fields: ['title', 'navbarLinks', 'main']
      }
    }
  }
} satisfies ModuleDefinition;
