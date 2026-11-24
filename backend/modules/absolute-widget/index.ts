import type { AposStyleField, ModuleDefinition } from 'apostrophe';
import { media } from '../../lib/area.ts';
import { layerStyles } from '../../lib/styles/index.ts';

const range = (label: string, property: string): AposStyleField => ({
  type: 'range',
  label,
  property,
  min: -100,
  max: 100,
  step: 1,
  unit: '%'
});

const edge = (side: string) =>
  range(side[0].toUpperCase() + side.slice(1), side);

const translate: AposStyleField = {
  type: 'object',
  label: 'Translate',
  property: 'translate',
  valueTemplate: '%x% %y%',
  options: {
    flat: true
  },
  fields: {
    add: {
      x: {
        type: 'range',
        label: 'Horizontal',
        min: -100,
        max: 100,
        step: 1,
        unit: '%',
        def: 0
      },
      y: {
        type: 'range',
        label: 'Vertical',
        min: -100,
        max: 100,
        step: 1,
        unit: '%',
        def: 0
      }
    }
  }
};

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'absolute-icon': 'PinOutline'
  },
  options: {
    label: 'Absolute',
    icon: 'absolute-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      content: {
        type: 'area',
        label: 'Content',
        options: {
          widgets: media
        }
      }
    }
  },
  styles: {
    add: {
      top: edge('top'),
      left: edge('left'),
      right: edge('right'),
      bottom: edge('bottom'),
      translate,
      layer: layerStyles
    }
  }
} satisfies ModuleDefinition;
