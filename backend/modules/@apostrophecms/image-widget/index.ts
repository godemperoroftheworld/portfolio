import type { ModuleDefinition } from 'apostrophe';
import {
  appearanceStyles,
  hoverStyles,
  layerStyles,
  marginStyles
} from '../../../lib/styles/index.ts';

export default {
  options: {
    stylesWrapper: false
  },
  styles: {
    add: {
      margin: marginStyles,
      appearance: appearanceStyles,
      layer: layerStyles,
      hover: hoverStyles
    }
  }
} satisfies ModuleDefinition;
