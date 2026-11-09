import type { ModuleDefinition } from 'apostrophe';

export default {
  extendMethods() {
    return {
      getDocsForExternalFront(
        _super: (...args: unknown[]) => unknown[],
        req: unknown,
        template: unknown,
        data: { global?: unknown },
        moduleName: unknown
      ) {
        const docs = _super(req, template, data, moduleName);
        return data.global ? [...docs, data.global] : docs;
      }
    };
  }
} satisfies ModuleDefinition;
