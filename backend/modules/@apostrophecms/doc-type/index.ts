import type { ModuleDefinition } from 'apostrophe';

interface UrlDoc {
  slug?: string;
  _url?: string;
}

function stripTrailingSlash(url: string) {
  const path = url.replace(/^[a-z]+:\/\/[^/]+/i, '');
  return path.length > 1 ? url.replace(/\/+$/, '') : url;
}

export default {
  extendQueries() {
    return {
      builders: {
        pageUrl: {
          async after(
            _super: (results: UrlDoc[]) => Promise<void> | void,
            results: UrlDoc[]
          ) {
            await _super(results);

            for (const result of results) {
              if (result.slug === '/' && result._url) {
                result._url = stripTrailingSlash(result._url);
              }
            }
          }
        }
      }
    };
  }
} satisfies ModuleDefinition;
