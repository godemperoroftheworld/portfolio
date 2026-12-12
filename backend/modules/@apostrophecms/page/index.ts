import type { ModuleDefinition } from 'apostrophe';

interface LocaleHomeRequest {
  url: string;
  locale: string;
  redirect?: string | null;
}

interface MiddlewareSelf {
  apos: {
    i18n: {
      locales: Record<string, { prefix?: string }>;
    };
  };
}

export default {
  options: {
    types: [
      {
        name: '@apostrophecms/home-page',
        label: 'Home'
      },
      {
        name: '@apostrophecms/blog-page',
        label: 'Blog'
      }
    ]
  },
  middleware(self: MiddlewareSelf) {
    return {
      serveLocaleHome(req: LocaleHomeRequest, _res: unknown, next: () => void) {
        if (req.redirect === `${req.url}/`) {
          const prefix = self.apos.i18n.locales[req.locale]?.prefix;

          if (prefix && req.url.startsWith(prefix)) {
            req.redirect = null;
            req.url = `/${req.url.slice(prefix.length)}`;
          }
        }

        return next();
      }
    };
  }
} satisfies ModuleDefinition;
