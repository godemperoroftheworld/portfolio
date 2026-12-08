import type {
  AposFieldChoice,
  AposStyleField,
  ModuleDefinition
} from 'apostrophe';
import { column } from '../../../lib/area.ts';
import {
  animationStyles,
  groupStyles,
  paddingStyles,
  spacingYStyle
} from '../../../lib/styles/index.ts';

function orderChoices(prefix: string): AposFieldChoice[] {
  return [
    { label: 'Default', value: '' },
    { label: 'First', value: `${prefix}order-first!` },
    { label: 'Last', value: `${prefix}order-last!` }
  ];
}

function orderStyle(
  label: string,
  prefix: string,
  help: string
): AposStyleField {
  return {
    type: 'select',
    label,
    help,
    class: true,
    def: '',
    choices: orderChoices(prefix)
  };
}

export default {
  fields: {
    add: {
      content: {
        type: 'area',
        options: {
          widgets: { ...column }
        }
      }
    }
  },
  styles: {
    add: {
      spacing: groupStyles('Spacing', {
        between: spacingYStyle
      }),
      padding: paddingStyles,
      responsiveOrder: groupStyles('Responsive order', {
        mobileOrder: orderStyle('Mobile', 'max-sm:', 'Below 40rem (640px).'),
        tabletOrder: orderStyle(
          'Tablet',
          'sm:max-lg:',
          'From 40rem (640px) to under 64rem (1024px).'
        ),
        desktopOrder: orderStyle('Desktop', 'lg:', 'From 64rem (1024px) up.')
      }),
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
