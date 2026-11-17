import type { ModuleDefinition } from 'apostrophe';
import { content } from '../../lib/area.ts';
import {
  animationStyles,
  appearanceStyles,
  marginStyles
} from '../../lib/styles/index.ts';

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
          widgets: content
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
