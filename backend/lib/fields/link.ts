import type { AposField } from 'apostrophe';

export const link = {
  linkType: {
    type: 'select',
    label: 'Link Type',
    choices: [
      { label: 'Page', value: 'page' },
      { label: 'File', value: 'file' },
      { label: 'URL', value: 'url' }
    ],
    def: 'page'
  },
  _linkPage: {
    type: 'relationship',
    label: 'Page',
    withType: '@apostrophecms/page',
    max: 1,
    if: {
      linkType: 'page'
    }
  },
  _linkFile: {
    type: 'relationship',
    withType: '@apostrophecms/file',
    label: 'File',
    max: 1,
    if: {
      linkType: 'file'
    }
  },
  linkUrl: {
    type: 'url',
    label: 'URL',
    if: {
      linkType: 'url'
    }
  },
  linkTarget: {
    type: 'checkboxes',
    label: 'Target',
    choices: [{ label: 'Open in new tab', value: '_blank' }]
  }
} satisfies Record<string, AposField>;

const linkConfig = { link };

export default linkConfig;
