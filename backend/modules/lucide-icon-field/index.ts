import type { ModuleDefinition } from 'apostrophe';
import {
  hasLucideIcon,
  normalizeLucideIconName,
  searchLucideIcons
} from '../../lib/lucideIcons.js';

interface LucideIconFieldType {
  name: string;
  apos: any;
  addFieldType(): void;
}

type Convert = (
  req: any,
  field: Record<string, any>,
  value: { icon?: string },
  destination: Record<string, any>
) => void;

export default {
  extend: '@apostrophecms/module',
  options: {
    label: 'Lucide icon'
  },
  init(self: LucideIconFieldType) {
    self.name = 'lucide-icon';
    self.addFieldType();
  },
  methods(self: LucideIconFieldType) {
    return {
      addFieldType() {
        self.apos.schema.addFieldType({
          name: self.name,
          extend: 'string',
          vueComponent: 'AposInputLucideIcon',
          convert: (async (_req, field, value, destination) => {
            const name = normalizeLucideIconName(value?.icon);
            if (!name || !hasLucideIcon(name)) {
              throw new Error(
                `lucide-icon field "${field.name}": "${value?.icon}" is not a Lucide icon name`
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
      '/api/v1/lucide-icons': (req: any) => {
        const query = typeof req.query.q === 'string' ? req.query.q : '';
        const limitRaw = Number.parseInt(req.query.limit, 10);
        const limit = Number.isFinite(limitRaw)
          ? Math.min(Math.max(limitRaw, 1), 500)
          : 200;
        return { icons: searchLucideIcons(query, limit) };
      }
    }
  })
} satisfies ModuleDefinition;
