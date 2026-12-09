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
  flexItemStyles,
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

const cardBorderColours: AposFieldChoice[] = colourChoices(
  '[&>div>.card]:border',
  {
    includeContent: true,
    includeDefault: false,
    extraClasses: (name) => `[--cutout-border-colour:var(--color-${name})]`
  }
);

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
        def: '[&>div>.card]:card-md text-base [&>h2]:text-base [&>div>.card>.card-title]:text-base [&_.rich-text]:prose-sm',
        choices: [
          {
            label: 'Small',
            value:
              '[&>div>.card]:card-sm text-sm [&>h2]:text-sm [&>div>.card>.card-title]:text-sm [&_.rich-text]:prose-sm'
          },
          {
            label: 'Medium',
            value:
              '[&>div>.card]:card-md text-base [&>h2]:text-base [&>div>.card>.card-title]:text-base [&_.rich-text]:prose-sm'
          },
          {
            label: 'Large',
            value:
              '[&>div>.card]:card-lg text-base [&>h2]:text-base [&>div>.card>.card-title]:text-base [&_.rich-text]:prose'
          },
          {
            label: 'XLarge',
            value:
              '[&>div>.card]:card-xl text-lg [&>h2]:text-lg [&>div>.card>.card-title]:text-lg [&_.rich-text]:prose-lg'
          }
        ]
      },
      width: {
        type: 'select',
        label: 'Width',
        class: true,
        def: 'w-fit',
        choices: [
          { label: 'Min', value: 'w-fit' },
          { label: 'XSmall', value: 'w-2xs sm:w-xs xl:w-sm' },
          { label: 'Small', value: 'w-xs sm:w-sm lg:w-md' },
          { label: 'Medium', value: 'w-sm sm:w-md lg:w-lg' },
          { label: 'Large', value: 'w-md sm:w-lg lg:w-xl' },
          { label: 'XLarge', value: 'w-lg: sm:w-xl lg:w-2xl' },
          { label: 'Max', value: 'w-full' }
        ]
      },
      aspect: {
        type: 'select',
        label: 'Aspect ratio',
        class: true,
        def: 'aspect-[4/5] [&>div>.card]:aspect-[4/5]',
        choices: [
          { label: 'Card', value: 'aspect-[4/5] [&>div>.card]:aspect-[4/5]' },
          {
            label: 'Square',
            value: 'aspect-square [&>div>.card]:aspect-square'
          },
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
          { label: 'Full', value: '[&>div>.card]:image-full' },
          { label: 'Side', value: '[&>div>.card]:card-side' }
        ]
      },
      border: {
        type: 'select',
        label: 'Border',
        class: true,
        def: '[&>div>.card]:border [&>div>.card]:border-solid [&>.cutout]:cutout-border',
        choices: [
          { label: 'None', value: '' },
          {
            label: 'Solid',
            value:
              '[&>div>.card]:border [&>div>.card]:border-solid [&>.cutout]:cutout-border'
          },
          {
            label: 'Dashed',
            value:
              '[&>div>.card]:border [&>div>.card]:border-dashed [&>.cutout]:cutout-border'
          }
        ]
      },
      borderColour: {
        type: 'select',
        label: 'Border colour',
        class: true,
        def: '[&>div>.card]:border-base-200 [--cutout-border-colour:var(--color-base-200)]',
        choices: cardBorderColours
      },
      background: {
        type: 'select',
        label: 'Background',
        def: '[&>div>.card]:bg-base-200',
        class: true,
        choices: colourChoices('[&>div>.card]:bg')
      },
      shadow: {
        type: 'select',
        label: 'Shadow',
        class: true,
        def: '',
        choices: scaleChoices({
          xs: '[&>div>.card]:shadow-xs',
          sm: '[&>div>.card]:shadow-sm',
          md: '[&>div>.card]:shadow-md',
          lg: '[&>div>.card]:shadow-lg',
          xl: '[&>div>.card]:shadow-xl'
        })
      },
      shadowColour: {
        type: 'select',
        label: 'Shadow colour',
        class: true,
        def: '',
        choices: colourChoices('[&>div>.card]:shadow', { suffix: '/30' })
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
      },
      fullWidthMobile: {
        type: 'boolean',
        label: 'Full width on mobile',
        help: 'Stretch the card to the full width below 40rem (640px).',
        def: true
      }
    },
    group: {
      content: {
        label: 'Content',
        fields: ['title', '_image', 'content', 'actions']
      },
      variant: {
        label: 'Variant',
        fields: [
          'titleType',
          'cutout',
          'cutoutType',
          'cutoutSize',
          'hover3d',
          'fullWidthMobile'
        ]
      },
      link: {
        label: 'Link',
        fields: ['linkType', '_linkPage', '_linkFile', 'linkUrl', 'linkTarget']
      }
    }
  },
  styles: {
    add: {
      card: cardStyles,
      flexItem: flexItemStyles,
      animation: animationStyles,
      hover: hoverStyles,
      contentBox: boxStyles('Content box', '.card-content'),
      actionsBox: boxStyles('Actions box', '.card-actions'),
      margin: marginStyles
    }
  }
} satisfies ModuleDefinition;
