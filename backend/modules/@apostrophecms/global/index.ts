import type { AposField, ModuleDefinition } from 'apostrophe';
import { layout, media } from '../../../lib/area.ts';
import { link } from '../../../lib/fields/link.ts';

const googleFontField = {
  type: 'google-font',
  max: 100
} satisfies AposField;

export default {
  fields: {
    add: {
      siteTitle: {
        type: 'string',
        label: 'Site Title',
        required: true
      },
      _logo: {
        type: 'relationship',
        withType: '@apostrophecms/image',
        label: 'Logo',
        help: 'Shown in the navbar in place of the site title.',
        max: 1
      },
      navLinks: {
        type: 'array',
        label: 'Navigation Links',
        help: 'Shown in the navbar, in order. Add a link to a page, a file, or any external URL.',
        min: 0,
        max: 10,
        fields: {
          add: {
            label: {
              type: 'string',
              label: 'Label',
              required: true
            },
            ...link,
            children: {
              type: 'array',
              label: 'Sub-links',
              help: 'Links shown in a dropdown under this item. The parent link still navigates; the arrow button opens the dropdown.',
              min: 0,
              max: 10,
              fields: {
                add: {
                  label: {
                    type: 'string',
                    label: 'Label',
                    required: true
                  },
                  ...link
                }
              }
            }
          }
        }
      },
      socialLinks: {
        type: 'array',
        label: 'Social Links',
        help: 'Icons shown in the navbar and footer. The icon is chosen by network.',
        min: 0,
        max: 10,
        fields: {
          add: {
            network: {
              type: 'select',
              label: 'Network',
              choices: [
                { label: 'Instagram', value: 'instagram' },
                { label: 'Facebook', value: 'facebook' },
                { label: 'TikTok', value: 'tiktok' },
                { label: 'X', value: 'x' },
                { label: 'YouTube', value: 'youtube' },
                { label: 'Threads', value: 'threads' },
                { label: 'Pinterest', value: 'pinterest' },
                { label: 'Spotify', value: 'spotify' },
                { label: 'Email', value: 'email' },
                { label: 'Other', value: 'other' }
              ],
              def: 'instagram'
            },
            linkUrl: {
              type: 'url',
              label: 'URL',
              required: true
            }
          }
        }
      },
      showSocialsInNavbar: {
        type: 'boolean',
        label: 'Show social links in the navbar',
        def: true
      },
      theme: {
        type: 'siteTheme',
        label: 'Theme',
        help: 'Customise the daisyUI light and dark colour palettes, radius, and component effects. Leave a token blank to use its daisyUI default.'
      },
      headingFont: {
        ...googleFontField,
        label: 'Heading font',
        help: 'Pick a Google Fonts family. Leave blank to use the system font stack.'
      },
      bodyFont: {
        ...googleFontField,
        label: 'Body font',
        help: 'Pick a Google Fonts family. Leave blank to use the system font stack.'
      },
      accentFont: {
        ...googleFontField,
        label: 'Accent font (optional)',
        help: 'Used by the "font-accent" utility. Leave blank to inherit the body font.'
      },
      monoFont: {
        ...googleFontField,
        label: 'Monospace font (optional)',
        help: 'Used by the "font-mono" utility. Leave blank to use the system monospace stack.'
      },
      footer: {
        type: 'area',
        label: 'Footer Widgets',
        options: {
          widgets: {
            ...media,
            ...layout
          }
        }
      },
      showSocialsInFooter: {
        type: 'boolean',
        label: 'Show social links in the footer',
        def: true
      }
    },
    group: {
      basics: {
        label: 'Site',
        fields: ['siteTitle']
      },
      navigation: {
        label: 'Navigation',
        fields: ['_logo', 'navLinks', 'showSocialsInNavbar']
      },
      social: {
        label: 'Social',
        fields: ['socialLinks']
      },
      footer: {
        label: 'Footer',
        fields: ['footer', 'showSocialsInFooter']
      },
      appearance: {
        label: 'Appearance',
        fields: ['theme', 'headingFont', 'bodyFont', 'accentFont', 'monoFont']
      }
    }
  }
} satisfies ModuleDefinition;
