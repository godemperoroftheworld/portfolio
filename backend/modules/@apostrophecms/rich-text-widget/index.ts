import type { ModuleDefinition } from 'apostrophe';
import { animationStyles, marginStyles } from '../../../lib/styles/index.ts';
import { scaleChoices } from '../../../lib/util/scale.ts';

export default {
  options: {
    stylesWrapper: false
  },
  styles: {
    add: {
      proseSize: {
        type: 'select',
        label: 'Prose size',
        class: true,
        def: 'max-md:prose md:prose-lg',
        choices: scaleChoices({
          xs: 'prose-sm',
          sm: 'max-md:prose-sm md:prose',
          md: 'max-md:prose md:prose-lg',
          lg: 'max-md:prose-lg md:prose-xl',
          xl: 'max-md:prose-xl md:prose-2xl'
        })
      },
      margin: marginStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
