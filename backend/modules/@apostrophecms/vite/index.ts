import type { ModuleDefinition } from 'apostrophe';

// The admin UI Vite build does not load the project's PostCSS config, so it
// needs Tailwind's Vite plugin injected directly.
export default {
  extendMethods() {
    return {
      async getAposViteConfig(_super: any, baseConfig: any) {
        const config = await _super(baseConfig);
        const { default: tailwindcss } = await import('@tailwindcss/vite');

        return async (env: any) => {
          const resolved = await config(env);
          return {
            ...resolved,
            plugins: [...(resolved?.plugins ?? []), tailwindcss()]
          };
        };
      }
    };
  }
} satisfies ModuleDefinition;
