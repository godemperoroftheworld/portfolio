import type { AposField, ModuleDefinition } from 'apostrophe';
import { layout, media } from '../../../lib/area.ts';
import { link } from '../../../lib/fields/link.ts';
import { getSocialNetwork, socialNetworks } from '../../../lib/socials.ts';
import { abilities } from '../../../lib/stats.ts';

const googleFontField = {
  type: 'google-font',
  max: 100
} satisfies AposField;

const abilityFields = Object.fromEntries(
  abilities.map(({ value, label, abbreviation }) => [
    value,
    {
      type: 'object',
      label: `${label} (${abbreviation})`,
      fields: {
        add: {
          label: {
            type: 'string',
            label: 'Label',
            def: label,
            required: true
          },
          abbreviation: {
            type: 'string',
            label: 'Abbreviation',
            def: abbreviation,
            required: true
          },
          score: {
            type: 'integer',
            label: 'Score',
            def: 10,
            min: 1,
            max: 30,
            required: true
          }
        }
      }
    } satisfies AposField
  ])
);

export default {
  fields: {
    add: {
      character: {
        type: 'object',
        label: 'Character',
        help: 'Ability labels and scores used by the KPI and skill widgets.',
        fields: {
          add: {
            level: {
              type: 'integer',
              label: 'Level',
              help: 'Used to derive the proficiency bonus for proficient skills.',
              min: 1,
              max: 20,
              def: 1
            },
            abilities: {
              type: 'object',
              label: 'Abilities',
              fields: {
                add: abilityFields
              }
            }
          }
        }
      },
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
              choices: socialNetworks.map(({ label, value }) => ({
                label,
                value
              })),
              def: 'instagram'
            },
            ...link,
            linkType: {
              ...link.linkType,
              choices: [
                { label: 'URL', value: 'url' },
                { label: 'File', value: 'file' }
              ],
              def: 'url'
            },
            linkTarget: {
              ...link.linkTarget,
              def: ['_blank']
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
      character: {
        label: 'Character',
        fields: ['character']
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
  },
  methods(self: any) {
    return {
      // Read live labels/abbreviations from Global for the widget select fields.
      async abilityChoices(req: any) {
        const global = await self.findGlobal(req);
        const configured = global?.character?.abilities ?? {};

        return abilities.map(({ value, label, abbreviation }) => {
          const ability = configured[value];
          const configuredLabel = ability?.label || label;
          const configuredAbbreviation = ability?.abbreviation || abbreviation;

          return {
            value,
            label: `${configuredLabel} (${configuredAbbreviation})`
          };
        });
      }
    };
  },
  handlers() {
    return {
      '@apostrophecms/page:beforeSend': {
        addSocialIcons(req: any) {
          for (const social of req.data.global?.socialLinks ?? []) {
            const network = getSocialNetwork(social.network);
            social.label = network?.label ?? social.network ?? 'Social link';
            social.icon = network?.icon ?? 'lucide:link';
          }
        }
      }
    };
  }
} satisfies ModuleDefinition;
