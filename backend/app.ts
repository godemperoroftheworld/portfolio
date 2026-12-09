import 'dotenv/config';
import apostrophe, { type AposConfig } from 'apostrophe';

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
          },
          fr: {
            label: 'Français',
            prefix: '/fr'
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
    'default-page': {},
    'hero-widget': {},
    'button-widget': {},
    'container-widget': {},
    'flex-widget': {},
    'image-gallery-widget': {},
    'merry-go-round-widget': {},
    'carousel-widget': {},
    'text-widget': {},
    'accordion-widget': {},
    'icon-field': {},
    'icon-widget': {},
    'location-field': {},
    'map-timeline-widget': {},
    'labeled-text-widget': {},
    'separator-widget': {},
    'embed-widget': {},
    'google-fonts': {},
    'theme-editor': {},
    'apos-tailwind': {},
    'card-widget': {},
    'kpi-widget': {},
    'skill-widget': {},
    'absolute-widget': {},
    webhook: {}
  }
} satisfies AposConfig);
