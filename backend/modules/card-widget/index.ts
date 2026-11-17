import type {
  AposFieldChoice,
  AposStyleField,
  ModuleDefinition
} from 'apostrophe';
import { content } from '../../lib/area.ts';
import { scaleChoices } from '../../lib/util/scale.ts';
import {
  backgroundColour,
  backgroundOpacity,
  flexBoxStyles,
  marginStyles
} from '../../lib/styles/index.ts';

const boxGaps: AposFieldChoice[] = scaleChoices({
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem'
});

// Property based so it can apply to inner card-content
const boxGapStyle: AposStyleField = {
  type: 'select',
  label: 'Gap',
  property: 'gap',
  def: '',
  skipFalsyValues: true,
  choices: boxGaps
};

function boxStyles(label: string, selector: string): AposStyleField {
  return {
    ...flexBoxStyles,
    label,
    selector,
    fields: {
      add: {
        ...flexBoxStyles.fields?.add,
        gap: { ...boxGapStyle }
      }
    }
  };
}

const cardStyles: AposStyleField = {
  type: 'object',
  label: 'Card',
  options: {
    flat: true
  },
  fields: {
    add: {
      size: {
        type: 'select',
        label: 'Size',
        class: true,
        def: 'card-md max-sm:w-full sm:w-sm lg:w-md min-h-48 sm:min-h-64 lg:min-h-96',
        choices: [
          {
            label: 'XSmall',
            value:
              'card-xs max-sm:w-full sm:w-2xs lg:w-xs min-h-24 sm:min-h-32 lg:min-h-40'
          },
          {
            label: 'Small',
            value:
              'card-sm max-sm:w-full sm:w-xs lg:w-sm min-h-32 sm:min-h-48 lg:min-h-64'
          },
          {
            label: 'Medium',
            value:
              'card-md max-sm:w-full sm:w-sm lg:w-md min-h-48 sm:min-h-64 lg:min-h-96'
          },
          {
            label: 'Large',
            value:
              'card-lg max-sm:w-full sm:w-md lg:w-lg min-h-64 sm:min-h-96 lg:min-h-128'
          },
          {
            label: 'XLarge',
            value:
              'card-xl max-sm:w-full sm:w-lg lg:w-xl min-h-96 sm:min-h-128 lg:min-h-svh'
          }
        ]
      },
      imageType: {
        type: 'select',
        label: 'Image type',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Full', value: 'image-full' },
          { label: 'Side', value: 'card-side' }
        ]
      },
      border: {
        type: 'select',
        label: 'Border',
        class: true,
        def: '',
        choices: [
          { label: 'Default', value: '' },
          { label: 'Solid', value: 'card-border' },
          { label: 'Dashed', value: 'card-dash' }
        ]
      },
      background: {
        ...backgroundColour(),
        if: undefined
      },
      backgroundOpacity: {
        ...backgroundOpacity,
        if: undefined
      }
    }
  }
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'card-icon': 'ViewColumn'
  },
  options: {
    label: 'Card',
    icon: 'card-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      title: {
        type: 'string',
        label: 'Title',
        required: true
      },
      _image: {
        type: 'relationship',
        label: 'Image',
        withType: '@apostrophecms/image',
        max: 1
      },
      content: {
        type: 'area',
        label: 'Content',
        options: {
          widgets: content
        }
      },
      actions: {
        type: 'area',
        label: 'Actions',
        options: {
          widgets: {
            button: {}
          }
        }
      }
    }
  },
  styles: {
    add: {
      card: cardStyles,
      contentBox: boxStyles('Content box', '.card-content'),
      actionsBox: boxStyles('Actions box', '.card-actions'),
      margin: marginStyles
    }
  }
} satisfies ModuleDefinition;
