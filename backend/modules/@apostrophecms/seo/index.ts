import type { ModuleDefinition } from 'apostrophe';

export default {
  extendMethods() {
    return {
      metaHead(_super: (req: unknown) => any[], req: unknown) {
        const nodes = _super(req);
        const website = nodes
          .flatMap((node) => node.body ?? [])
          .flatMap((part) => part.json?.['@graph'] ?? [])
          .find((schema) => schema['@type'] === 'WebSite');

        if (website) {
          delete website.potentialAction;
        }

        return nodes;
      }
    };
  }
} satisfies ModuleDefinition;
