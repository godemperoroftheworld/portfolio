import type { Apos, ModuleDefinition } from 'apostrophe';

const GOOGLE_FONTS_API = 'https://www.googleapis.com/webfonts/v1/webfonts';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface GoogleFont {
  family: string;
  category?: string;
}

interface GoogleFontsResponse {
  items?: Array<{ family?: string; category?: string }>;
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
        const key = process.env.GOOGLE_FONTS_API_KEY;
        if (!key) {
          throw self.apos.error(
            'invalid',
            'GOOGLE_FONTS_API_KEY is not set. The Google Fonts field requires a Google Fonts Developer API key.'
          );
        }

        if (self.fontsCache && Date.now() - self.fontsCacheAt < CACHE_TTL_MS) {
          return self.fontsCache;
        }

        if (self.fontsFetch) {
          return self.fontsFetch;
        }

        self.fontsFetch = (async () => {
          try {
            const url = new URL(GOOGLE_FONTS_API);
            url.searchParams.set('key', key);
            url.searchParams.set('sort', 'popularity');

            const response = await fetch(url, {
              signal: AbortSignal.timeout(10_000)
            });

            if (!response.ok) {
              throw new Error(
                `Google Fonts API responded with ${response.status}`
              );
            }

            const data = (await response.json()) as GoogleFontsResponse;
            const fonts = (data.items ?? [])
              .filter(
                (item): item is GoogleFont => typeof item.family === 'string'
              )
              .map(({ family, category }) => ({ family, category }));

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
