import type { ModuleDefinition } from 'apostrophe';
import { loadCharacter } from '../../lib/character.ts';
import { abilities } from '../../lib/stats.ts';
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
  extendMethods() {
    return {
      load: loadCharacter
    };
  },
  fields: {
    add: {
      ability: {
        type: 'select',
        label: 'Ability',
        help: 'The score and modifier are read from Global → Character.',
        required: true,
        def: abilities[0].value,
        choices: '@apostrophecms/global:abilityChoices()'
      },
      showRoller: {
        type: 'boolean',
        label: 'Dice Roller',
        def: true
      }
    },
    group: {
      content: {
        label: 'Content',
        fields: ['ability', 'showRoller']
      }
    }
  },
  styles: {
    add: {
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
