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
      proficient: {
        type: 'boolean',
        label: 'Proficient',
        help: "Adds the character's proficiency bonus to the skill modifier.",
        def: false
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
        fields: ['ability', 'name', 'proficient', 'showRoller']
      }
    }
  },
  styles: {
    add: {
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
