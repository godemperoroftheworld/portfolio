import type { ModuleDefinition } from 'apostrophe';
import { hoverStyles } from '../../lib/styles/index.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'kpi-icon': 'ChartLine'
  },
  options: {
    label: 'KPI',
    icon: 'kpi-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      label: {
        type: 'string',
        label: 'Label'
      },
      value: {
        type: 'integer',
        label: 'Value',
        required: true
      },
      showRoller: {
        type: 'boolean',
        label: 'Dice Roller',
        default: true
      }
    },
    group: {
      content: {
        label: 'Content',
        fields: ['value', 'label', 'showRoller']
      }
    }
  },
  styles: {
    add: {
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
