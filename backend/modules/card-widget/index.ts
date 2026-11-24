import type {
  AposFieldChoice,
  AposStyleField,
  ModuleDefinition
} from 'apostrophe';
import { content } from '../../lib/area.ts';
import { link } from '../../lib/fields/link.ts';
import { scaleChoices } from '../../lib/util/scale.ts';
import {
  animationStyles,
  flexBoxStyles,
  hoverStyles,
  marginStyles
} from '../../lib/styles/index.ts';
import { colourChoices } from '../../lib/util/colour.ts';

const boxGaps: AposFieldChoice[] = scaleChoices({
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem'
});

const cardBorderColours: AposFieldChoice[] = colourChoices('[&_.card]:border', {
  includeContent: true,
  includeDefault: false,
  extraClasses: (name) => `[--cutout-border-colour:var(--color-${name})]`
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
        def: '[&_.card]:card-md sm:w-xs lg:w-sm text-base [&_.card-title]:text-base',
        choices: [
          {
            label: 'Min',
            value: '[&_.card]:card-sm text-sm size-fit [&_.card-title]:text-sm'
          },
          {
            label: 'XSmall',
            value:
              '[&_.card]:card-sm sm:w-3xs lg:w-2xs text-sm [&_.card-title]:text-sm'
          },
          {
            label: 'Small',
            value:
              '[&_.card]:card-sm sm:w-2xs lg:w-xs text-sm [&_.card-title]:text-sm'
          },
          {
            label: 'Medium',
            value:
              '[&_.card]:card-md sm:w-xs lg:w-sm text-base [&_.card-title]:text-base'
          },
          {
            label: 'Large',
            value:
              '[&_.card]:card-lg sm:w-sm lg:w-md text-base [&_.card-title]:text-base'
          },
          {
            label: 'XLarge',
            value:
              '[&_.card]:card-xl sm:w-md lg:w-lg text-lg [&_.card-title]:text-lg'
          },
          {
            label: 'Max',
            value: '[&_.card]:card-xl w-svw text-lg [&_.card-title]:text-lg'
          }
        ]
      },
      aspect: {
        type: 'select',
        label: 'Aspect ratio',
        class: true,
        def: 'aspect-[4/5] [&_.card]:aspect-[4/5]',
        choices: [
          { label: 'Card', value: 'aspect-[4/5] [&_.card]:aspect-[4/5]' },
          { label: 'Square', value: 'aspect-square [&_.card]:aspect-square' },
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
          { label: 'Full', value: '[&_.card]:image-full' },
          { label: 'Side', value: '[&_.card]:card-side' }
        ]
      },
      border: {
        type: 'select',
        label: 'Border',
        class: true,
        def: '[&_.card]:border [&_.card]:border-solid [&_.cutout]:cutout-border',
        choices: [
          { label: 'None', value: '' },
          {
            label: 'Solid',
            value:
              '[&_.card]:border [&_.card]:border-solid [&_.cutout]:cutout-border'
          },
          {
            label: 'Dashed',
            value:
              '[&_.card]:border [&_.card]:border-dashed [&_.cutout]:cutout-border'
          }
        ]
      },
      borderColour: {
        type: 'select',
        label: 'Border colour',
        class: true,
        def: '[&_.card]:border-base-200 [--cutout-border-colour:var(--color-base-200)]',
        choices: cardBorderColours
      },
      background: {
        type: 'select',
        label: 'Background',
        def: '[&_.card]:bg-base-200',
        class: true,
        choices: colourChoices('[&_.card]:bg')
      },
      shadow: {
        type: 'select',
        label: 'Shadow',
        class: true,
        def: '',
        choices: scaleChoices({
          xs: '[&_.card]:shadow-xs',
          sm: '[&_.card]:shadow-sm',
          md: '[&_.card]:shadow-md',
          lg: '[&_.card]:shadow-lg',
          xl: '[&_.card]:shadow-xl'
        })
      },
      shadowColour: {
        type: 'select',
        label: 'Shadow colour',
        class: true,
        def: '',
        choices: colourChoices('[&_.card]:shadow', { suffix: '/30' })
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
      cutoutType: {
        type: 'select',
        label: 'Cutout Type',
        class: true,
        def: '',
        choices: [
          { label: 'Corners', value: '' },
          { label: 'Ribbon', value: 'cutout-ribbon' },
          { label: 'Shield', value: 'cutout-shield' }
        ]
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
      },
      titleType: {
        type: 'select',
        label: 'Title type',
        def: 'ribbon',
        choices: [
          { label: 'Ribbon', value: 'ribbon' },
          { label: 'Plain', value: 'plain' }
        ]
      }
    },
    group: {
      content: {
        label: 'Content',
        fields: ['title', '_image', 'content', 'actions']
      },
      variant: {
        label: 'Variant',
        fields: ['titleType', 'cutout', 'cutoutType', 'cutoutSize', 'hover3d']
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', 'linkFile', 'linkUrl', 'linkTarget']
      }
    }
  },
  styles: {
    add: {
      card: cardStyles,
      animation: animationStyles,
      hover: hoverStyles,
      contentBox: boxStyles('Content box', '.card-content'),
      actionsBox: boxStyles('Actions box', '.card-actions'),
      margin: marginStyles
    }
  }
} satisfies ModuleDefinition;
