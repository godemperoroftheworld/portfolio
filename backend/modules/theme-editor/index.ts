import type { ModuleDefinition } from 'apostrophe';
import { DEFAULT_THEMES, THEME_PRESETS } from './lib/presets.js';
import { isEmptyTheme, parseTheme } from './lib/theme.js';

interface ThemeEditorModule {
  apos: any;
  addThemeFieldType(): void;
}

export default {
  extend: '@apostrophecms/module',
  options: {
    label: 'Theme Editor'
  },
  init(self: ThemeEditorModule) {
    self.addThemeFieldType();
  },
  methods(self: ThemeEditorModule) {
    return {
      addThemeFieldType() {
        self.apos.schema.addFieldType({
          name: 'siteTheme',
          extend: 'string',
          vueComponent: 'AposInputThemeEditor',
          // Stored JSON, not prose: exclude from search and extraction.
          extract() {
            return [];
          },
          index() {
            // Exclude JSON from search.
          },
          convert(
            _req: any,
            field: any,
            data: Record<string, unknown>,
            destination: Record<string, unknown>
          ) {
            const raw = data[field.name];

            if (raw === undefined || raw === null || raw === '') {
              destination[field.name] = '';
              return;
            }

            if (typeof raw !== 'string' || raw.length > 100_000) {
              throw self.apos.error('invalid');
            }

            const theme = parseTheme(raw);
            if (!theme) {
              throw self.apos.error('invalid');
            }

            destination[field.name] = isEmptyTheme(theme)
              ? ''
              : JSON.stringify(theme);
          }
        });
      }
    };
  },
  apiRoutes(self: ThemeEditorModule) {
    return {
      get: {
        presets(req: any) {
          if (!req.user) {
            throw self.apos.error('forbidden');
          }
          return {
            defaults: DEFAULT_THEMES,
            presets: THEME_PRESETS
          };
        }
      }
    };
  }
} satisfies ModuleDefinition;
