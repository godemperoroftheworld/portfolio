import type { ModuleDefinition } from 'apostrophe';
import sanitizeHtml from 'sanitize-html';
import animationStyles from '../../lib/animation.ts';
import { borderStyle } from '../../lib/block/border.ts';
import { roundedStyle } from '../../lib/block/round.ts';
import { widthsStyle } from '../../lib/block/size.ts';
import { marginStyles } from '../../lib/styles.ts';

const EMBED_ATTRIBUTES = [
  'allow',
  'allowfullscreen',
  'frameborder',
  'height',
  'loading',
  'referrerpolicy',
  'sandbox',
  'src',
  'title',
  'width'
];

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [...sanitizeHtml.defaults.allowedTags, 'iframe', 'img'],
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    iframe: EMBED_ATTRIBUTES
  },
  allowedSchemes: ['https'],
  allowProtocolRelative: false
};

export function sanitizeEmbedCode(input: unknown): string {
  if (typeof input !== 'string') {
    return '';
  }

  return sanitizeHtml(input.trim(), OPTIONS);
}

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
      round: roundedStyle,
      border: borderStyle,
      width: widthsStyle,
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
