import type { ModuleDefinition } from 'apostrophe';

export default {
  extend: '@apostrophecms/module',
  options: {
    label: 'Location'
  },
  init(self: any) {
    self.apos.schema.addFieldType({
      name: 'location',
      extend: 'string',
      vueComponent: 'AposInputLocation'
    });
  }
} satisfies ModuleDefinition;
