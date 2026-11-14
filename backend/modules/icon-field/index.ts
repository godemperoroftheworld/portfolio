import type { ModuleDefinition } from 'apostrophe';
import {
  hasIconOption,
  searchIcons
} from '../../lib/util/icons.ts';

interface IconFieldType {
  name: string;
  apos: any;
  addFieldType(): void;
}

type Convert = (
  req: any,
  field: Record<string, any>,
  value: Record<string, unknown>,
  destination: Record<string, any>
) => void;

export default {
  extend: '@apostrophecms/module',
  options: {
    label: 'Icon'
  },
  init(self: IconFieldType) {
    self.name = 'icon';
    self.addFieldType();
  },
  methods(self: IconFieldType) {
    return {
      addFieldType() {
        self.apos.schema.addFieldType({
          name: self.name,
          extend: 'string',
          vueComponent: 'AposInputIcon',
          convert: (async (_req, field, value, destination) => {
            const name = (value?.[field.name] as string)?.trim()?.toLowerCase();
            if (!name || !hasIconOption(name)) {
              throw new Error(
                `icon field "${field.name}": "${name}" is not a valid icon name`
              );
            }
            destination[field.name] = name;
          }) satisfies Convert
        });
      }
    };
  },
  apiRoutes: () => ({
    get: {
      '/api/v1/icons': (req: any) => {
        const query = typeof req.query.q === 'string' ? req.query.q : '';
        return {
          icons: searchIcons(query)
        };
      }
    }
  })
} satisfies ModuleDefinition;
