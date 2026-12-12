import type { ModuleDefinition } from 'apostrophe';
import { column } from '../../../lib/area.js';

function stripColourStyles(html: string): string {
  return html.replace(
    /\sstyle=(["'])([\s\S]*?)\1/gi,
    (_match, quote: string, styles: string) => {
      const cleaned = styles
        .split(';')
        .map((part) => part.trim())
        .filter((part) => part && !/^color\s*:/i.test(part))
        .join('; ');

      return cleaned ? ` style=${quote}${cleaned}${quote}` : '';
    }
  );
}

function stripWidgetColours(node: unknown): boolean {
  if (!node || typeof node !== 'object') {
    return false;
  }

  if (Array.isArray(node)) {
    return node.reduce(
      (changed, item) => stripWidgetColours(item) || changed,
      false
    );
  }

  const widget = node as Record<string, unknown>;
  let changed = false;

  if (
    widget.type === '@apostrophecms/rich-text' &&
    typeof widget.content === 'string'
  ) {
    const content = stripColourStyles(widget.content);
    if (content !== widget.content) {
      widget.content = content;
      changed = true;
    }
  }

  for (const value of Object.values(widget)) {
    if (stripWidgetColours(value)) {
      changed = true;
    }
  }

  return changed;
}

export default {
  options: {
    localized: false,
    contextual: true
  },
  init(self: any) {
    self.apos.migration.add('blog:strip-inline-colours', async () => {
      const docs = await self.apos.doc.db
        .find({ type: '@apostrophecms/blog' })
        .toArray();

      for (const doc of docs) {
        if (stripWidgetColours(doc.main)) {
          await self.apos.doc.db.updateOne(
            { _id: doc._id },
            { $set: { main: doc.main } }
          );
        }
      }
    });
  },
  handlers() {
    return {
      beforeSave: {
        stripInlineColours(_req: unknown, doc: any) {
          stripWidgetColours(doc.main);
        }
      }
    };
  },
  fields: {
    add: {
      _image: {
        type: 'relationship',
        label: 'Image',
        withType: '@apostrophecms/image',
        max: 1
      },
      description: {
        type: 'string',
        label: 'Description'
      },
      main: {
        type: 'area',
        options: {
          widgets: column
        }
      }
    },
    group: {
      basics: {
        label: 'Basics',
        fields: ['title', 'publishedAt', '_image', 'description', 'main']
      }
    }
  }
} satisfies ModuleDefinition;
