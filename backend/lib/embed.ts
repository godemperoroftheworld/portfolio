import sanitizeHtml from 'sanitize-html';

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

// Keep Apostrophe's default allowlist and only add what iframe embeds need.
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
