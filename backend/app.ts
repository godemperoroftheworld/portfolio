import 'dotenv/config';
import apostrophe, { type AposConfig } from 'apostrophe';
import { column } from './lib/area.ts';
import { animationStyles, marginStyles } from './lib/styles/index.ts';
import { scaleChoices } from './lib/util/scale.ts';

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
    '@apostrophecms/rich-text-widget': {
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
    'lucide-icon-field': {},
    'icon-widget': {},
    'embed-widget': {},
    'google-fonts': {},
    'theme-editor': {},
    'apos-tailwind': {},
    webhook: {}
  }
} satisfies AposConfig);
