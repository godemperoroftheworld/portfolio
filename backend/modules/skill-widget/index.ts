import type { ModuleDefinition } from 'apostrophe';
import { loadCharacter } from '../../lib/character.ts';
import { abilities } from '../../lib/stats.ts';
import { hoverStyles } from '../../lib/styles/index.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'skill-icon': 'StarOutline'
  },
  options: {
    label: 'Skill',
    icon: 'skill-icon',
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
        help: 'The skill modifier is calculated from this ability score in Global → Character.',
        required: true,
        def: abilities[0].value,
        choices: '@apostrophecms/global:abilityChoices()'
      },
      name: {
        type: 'string',
        label: 'Skill name',
        help: 'For example Athletics or Deception.',
        required: true
      },
      proficiency: {
        type: 'select',
        label: 'Proficiency',
        help: 'Proficient adds the proficiency bonus. Expertise doubles it.',
        choices: [
          { label: 'None', value: 'none' },
          { label: 'Proficient', value: 'proficient' },
          { label: 'Expertise', value: 'expertise' }
        ],
        def: 'none'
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
        fields: ['ability', 'name', 'proficiency', 'showRoller']
      }
    }
  },
  styles: {
    add: {
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
