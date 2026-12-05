import type { ModuleDefinition } from 'apostrophe';
import { full } from '../../lib/area.ts';
import { navLinkFields } from '../../lib/fields/nav-links.ts';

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
        fields: ['title', 'topMargin', 'navbarLinks', 'main']
      }
    }
  }
} satisfies ModuleDefinition;
