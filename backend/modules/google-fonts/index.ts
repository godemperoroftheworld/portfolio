import type { Apos, ModuleDefinition } from 'apostrophe';

const GOOGLE_FONTS_METADATA = 'https://fonts.google.com/metadata/fonts';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface GoogleFont {
  family: string;
  category?: string;
}

interface GoogleFontsResponse {
  familyMetadataList?: Array<{
    family?: string;
    category?: string;
    defaultSort?: number;
  }>;
}

interface GoogleFontsModule {
  apos: Apos;
  fontsCache: GoogleFont[] | null;
  fontsCacheAt: number;
  fontsFetch: Promise<GoogleFont[]> | null;
  getFonts(): Promise<GoogleFont[]>;
}

export default {
  extend: '@apostrophecms/module',
  options: {
    label: 'Google Fonts'
  },
  init(self: GoogleFontsModule) {
    self.fontsCache = null;
    self.fontsCacheAt = 0;
    self.fontsFetch = null;
    self.apos.schema.addFieldType({
      name: 'google-font',
      extend: 'string',
      vueComponent: 'AposInputGoogleFont'
    });
  },
  methods(self: GoogleFontsModule) {
    return {
      async getFonts(): Promise<GoogleFont[]> {
        if (self.fontsCache && Date.now() - self.fontsCacheAt < CACHE_TTL_MS) {
          return self.fontsCache;
        }

        if (self.fontsFetch) {
          return self.fontsFetch;
        }

        self.fontsFetch = (async () => {
          try {
            const response = await fetch(GOOGLE_FONTS_METADATA, {
              signal: AbortSignal.timeout(10_000)
            });

            if (!response.ok) {
              throw new Error(
                `Google Fonts metadata responded with ${response.status}`
              );
            }

            const data = (await response.json()) as GoogleFontsResponse;
            const fonts = (data.familyMetadataList ?? [])
              .sort(
                (a, b) =>
                  (a.defaultSort ?? Number.MAX_SAFE_INTEGER) -
                  (b.defaultSort ?? Number.MAX_SAFE_INTEGER)
              )
              .filter(
                (item): item is GoogleFont => typeof item.family === 'string'
              )
              .map(({ family, category }) => ({
                family,
                category: category?.toLowerCase()
              }));

            self.fontsCache = fonts;
            self.fontsCacheAt = Date.now();
            return fonts;
          } finally {
            self.fontsFetch = null;
          }
        })();

        return self.fontsFetch;
      }
    };
  },
  apiRoutes(self: GoogleFontsModule) {
    return {
      get: {
        async list(req: any) {
          if (!req.user) {
            throw self.apos.error('forbidden');
          }
          return {
            fonts: await self.getFonts()
          };
        }
      }
    };
  }
} satisfies ModuleDefinition;
