import type {
  AposFieldChoice,
  AposStyleField,
  ModuleDefinition
} from 'apostrophe';
import { content } from '../../lib/area.ts';
import { link } from '../../lib/fields/link.ts';
import { scaleChoices } from '../../lib/util/scale.ts';
import {
  backgroundColour,
  backgroundOpacity,
  flexBoxStyles,
  marginStyles
} from '../../lib/styles/index.ts';
import { borderColours } from '../../lib/styles/block/border.ts';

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
        def: 'card-md max-sm:w-full sm:w-xs lg:w-sm',
        choices: [
          {
            label: 'XSmall',
            value: 'card-sm max-sm:w-full sm:w-3xs lg:w-2xs'
          },
          {
            label: 'Small',
            value: 'card-md max-sm:w-full sm:w-2xs lg:w-xs'
          },
          {
            label: 'Medium',
            value: 'card-lg max-sm:w-full sm:w-xs lg:w-sm'
          },
          {
            label: 'Large',
            value: 'card-xl max-sm:w-full sm:w-sm lg:w-md'
          },
          {
            label: 'XLarge',
            value: 'card-xl max-sm:w-full sm:w-md lg:w-lg'
          }
        ]
      },
      aspect: {
        type: 'select',
        label: 'Aspect ratio',
        class: true,
        def: 'aspect-[4/5]',
        choices: [
          { label: 'Card', value: 'aspect-[4/5]' },
          { label: 'Square', value: 'aspect-square' },
          { label: 'Fit', value: '' }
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
        def: 'card-border',
        choices: [
          { label: 'None', value: '' },
          { label: 'Solid', value: 'card-border' },
          { label: 'Dashed', value: 'card-dash' }
        ]
      },
      borderColour: {
        type: 'select',
        label: 'Border colour',
        class: true,
        def: 'border-base-200',
        choices: borderColours
      },
      background: {
        ...backgroundColour(),
        def: 'base-200',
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
        label: 'Title'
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
      },
      hover3d: {
        type: 'boolean',
        label: '3D hover effect',
        def: false
      },
      ...link,
      cutout: {
        type: 'boolean',
        label: 'Cutout',
        def: false
      },
      cutoutSize: {
        type: 'select',
        label: 'Cutout size',
        class: true,
        def: 'cutout-md',
        choices: [
          { label: 'Small', value: 'cutout-sm' },
          { label: 'Medium', value: 'cutout-md' },
          { label: 'Large', value: 'cutout-lg' }
        ]
      }
    },
    group: {
      content: {
        label: 'Content',
        fields: [
          'title',
          '_image',
          'content',
          'actions',
          'cutout',
          'cutoutSize'
        ]
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', '_linkFile', 'linkUrl', 'linkTarget']
      },
      behaviour: {
        label: 'Behaviour',
        fields: ['hover3d']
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
