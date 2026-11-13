import type { ModuleDefinition } from 'apostrophe';
import {
  appearanceStyles,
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
      layer: layerStyles
    }
  }
} satisfies ModuleDefinition;
