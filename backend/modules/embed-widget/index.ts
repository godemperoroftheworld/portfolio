import type { ModuleDefinition } from 'apostrophe';
import animationStyles from '../../lib/animation.js';
import { sanitizeEmbedCode } from '../../lib/embed.js';
import { marginStyles } from '../../lib/styles.js';

export default {
  extend: '@apostrophecms/widget-type',
  options: {
    label: 'Embed',
    icon: 'code-tags-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      code: {
        type: 'string',
        label: 'Embed code',
        help: 'Paste iframe-based embed code from a provider such as YouTube, Vimeo, Google Maps, Spotify, or Calendly. Scripts, event handlers, and unsafe URLs are removed when the widget is saved.',
        textarea: true,
        required: true
      }
    }
  },
  styles: {
    add: {
      margin: marginStyles,
      animation: animationStyles
    }
  },
  extendMethods() {
    return {
      async sanitize(
        _super: (...args: any[]) => Promise<Record<string, any>>,
        ...args: any[]
      ) {
        const output = await _super(...args);

        if (!output.aposPlaceholder) {
          output.code = sanitizeEmbedCode(output.code);
        }

        return output;
      }
    };
  }
} satisfies ModuleDefinition;
