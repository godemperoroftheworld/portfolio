import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.ts';
import { marginStyles, sizeStyles } from '../../lib/styles.ts';

const carouselAlignmentStyle: AposStyleField = {
  type: 'select',
  label: 'Carousel alignment',
  def: 'carousel-start',
  choices: [
    { label: 'Start', value: 'carousel-start' },
    { label: 'Center', value: 'carousel-center' },
    { label: 'End', value: 'carousel-end' }
  ]
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'image-gallery-icon': 'ViewGridOutline'
  },
  options: {
    label: 'Image gallery',
    icon: 'image-gallery-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      images: {
        type: 'area',
        label: 'Images',
        options: {
          widgets: {
            '@apostrophecms/image': {}
          }
        }
      },
      layout: {
        type: 'select',
        label: 'Layout',
        help: 'Grid lays the images out in columns. Carousel lays them out in a single horizontally scrollable row.',
        choices: [
          {
            label: 'Grid',
            value: 'grid'
          },
          {
            label: 'Carousel',
            value: 'carousel'
          }
        ],
        def: 'grid'
      }
    },
    group: {
      images: {
        label: 'Images',
        fields: ['images']
      },
      display: {
        label: 'Display',
        fields: ['layout']
      }
    }
  },
  styles: {
    add: {
      carouselAlignment: carouselAlignmentStyle,
      margin: marginStyles,
      size: sizeStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
