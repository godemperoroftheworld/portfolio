import type { ModuleDefinition } from 'apostrophe';
import {
  animationStyles,
  marginStyles,
  sizeStyles
} from '../../lib/styles/index.ts';
import { iconSizeChoices } from '../../lib/util/icons.ts';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'merry-go-round-icon': 'ViewCarouselOutline'
  },
  options: {
    label: 'Merry-go-round',
    icon: 'merry-go-round-icon',
    stylesWrapper: false
  },
  init(self: any) {
    // Convert the old area of image/icon widgets into arrays of image and
    // icon fields. Kept idempotent so it is safe to run more than once.
    self.apos.migration.add(
      'merry-go-round-widget:slides-to-arrays',
      async () => {
        await self.apos.migration.eachWidget(
          {},
          5,
          async (doc: any, widget: any, dotPath: string) => {
            if (widget.type !== 'merry-go-round') {
              return;
            }
            if (Array.isArray(widget.images)) {
              return;
            }

            const items = widget.images?.items;
            if (!Array.isArray(items) || !items.length) {
              return;
            }

            const images = [];
            const icons = [];

            for (const item of items) {
              if (item.type === 'icon' && item.icon) {
                icons.push({
                  _id: self.apos.util.generateId(),
                  metaType: 'arrayItem',
                  icon: item.icon
                });
              } else if (item.type === '@apostrophecms/image' && item._image) {
                images.push({
                  _id: self.apos.util.generateId(),
                  metaType: 'arrayItem',
                  _image: item._image
                });
              }
            }

            if (!images.length && !icons.length) {
              return;
            }

            const iconSize =
              items.find((item: any) => item.iconStyle?.size)?.iconStyle
                ?.size ?? 'size-8';

            await self.apos.doc.db.updateOne(
              { _id: doc._id },
              {
                $set: {
                  [`${dotPath}.slideType`]: icons.length ? 'icon' : 'image',
                  [`${dotPath}.images`]: images,
                  [`${dotPath}.icons`]: icons,
                  [`${dotPath}.iconSize`]: iconSize
                }
              }
            );
          }
        );
      }
    );
  },
  fields: {
    add: {
      icons: {
        type: 'array',
        label: 'Icons',
        help: 'Each icon becomes one slide.',
        fields: {
          add: {
            icon: {
              type: 'icon',
              label: 'Icon',
              required: true,
              def: 'lucide:heart'
            }
          }
        }
      },
      iconSize: {
        type: 'select',
        label: 'Icon size',
        help: 'Applies to every icon in the carousel.',
        choices: iconSizeChoices({ includeDefault: false }),
        def: 'size-8'
      },
      speed: {
        type: 'select',
        label: 'Speed',
        choices: [
          { label: 'Slow', value: 'slow' },
          { label: 'Medium', value: 'medium' },
          { label: 'Fast', value: 'fast' }
        ],
        def: 'medium'
      },
      direction: {
        type: 'select',
        label: 'Direction',
        choices: [
          { label: 'Forward', value: 'forward' },
          { label: 'Backward', value: 'backward' }
        ],
        def: 'forward'
      },
      pauseOnHover: {
        type: 'boolean',
        label: 'Pause on hover',
        def: true
      },
      gap: {
        type: 'select',
        label: 'Gap',
        choices: [
          { label: 'None', value: '0' },
          { label: 'Small', value: '8' },
          { label: 'Medium', value: '16' },
          { label: 'Large', value: '24' },
          { label: 'XLarge', value: '32' }
        ],
        def: '16'
      }
    },
    group: {
      slides: {
        label: 'Slides',
        fields: ['icons', 'iconSize']
      },
      behaviour: {
        label: 'Behaviour',
        fields: ['speed', 'direction', 'pauseOnHover', 'gap']
      }
    }
  },
  styles: {
    add: {
      margin: marginStyles,
      size: sizeStyles,
      animation: animationStyles
    }
  }
} satisfies ModuleDefinition;
