import type { ModuleDefinition } from 'apostrophe';

// Admin Vite build skips the project PostCSS config; inject Tailwind here.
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
