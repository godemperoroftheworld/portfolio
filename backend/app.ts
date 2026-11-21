import 'dotenv/config';
import apostrophe, { type AposConfig } from 'apostrophe';
import { column } from './lib/area.ts';
import { groupStyles, spacingYStyle } from './lib/styles/index.ts';

apostrophe({
  root: import.meta,
  shortName: 'astro-cms-quickstart',
  modules: {
    '@apostrophecms/vite': {},
    '@apostrophecms/i18n': {
      options: {
        defaultLocale: 'en',
        locales: {
          en: {
            label: 'English'
          }
        }
      }
    },
    '@apostrophecms/image': {
      options: {
        localized: false
      }
    },
    '@apostrophecms/video-widget': {},
    '@apostrophecms/url': {},
    '@apostrophecms/styles': {},
    '@apostrophecms/seo': {
      options: {
        seoGoogleVerification: true
      }
    },
    '@apostrophecms/sitemap': {},
    '@apostrophecms/global': {
      options: {
        seoGoogleAnalytics: true
      }
    },
    '@apostrophecms/layout-column-widget': {
      styles: {
        add: {
          spacing: groupStyles('Spacing', {
            between: spacingYStyle
          })
        }
      },
      fields: {
        add: {
          content: {
            type: 'area',
            options: {
              widgets: { ...column }
            }
          }
        }
      }
    },
    'default-page': {},
    'hero-widget': {},
    'button-widget': {},
    'container-widget': {},
    'flex-widget': {},
    'image-gallery-widget': {},
    'merry-go-round-widget': {},
    'text-widget': {},
    'accordion-widget': {},
    'icon-field': {},
    'icon-widget': {},
    'labeled-text-widget': {},
    'separator-widget': {},
    'embed-widget': {},
    'google-fonts': {},
    'theme-editor': {},
    'apos-tailwind': {},
    'card-widget': {},
    webhook: {}
  }
} satisfies AposConfig);
