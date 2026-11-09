import type { ModuleDefinition } from 'apostrophe';
import { column } from '../../lib/area.js';
import animationStyles from '../../lib/animation.js';
import { appearanceStyles, marginStyles } from '../../lib/styles.js';

export default {
  extend: '@apostrophecms/widget-type',
  options: {
    label: 'Accordion',
    icon: 'chevron-down-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      title: {
        type: 'string',
        label: 'Title',
        required: true
      },
      body: {
        type: 'area',
        label: 'Body',
        options: {
          widgets: column
        }
      },
      defaultOpen: {
        type: 'boolean',
        label: 'Open by default',
        default: false
      }
    },
    group: {
      content: {
        label: 'Content',
        fields: ['title', 'body']
      },
      behaviour: {
        label: 'Behaviour',
        fields: ['defaultOpen']
      }
    }
  },
  styles: {
    add: {
      margin: marginStyles,
      appearance: appearanceStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
