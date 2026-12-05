import type { ModuleDefinition } from 'apostrophe';

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'map-timeline-icon': 'MapMarker'
  },
  options: {
    label: 'Map timeline',
    icon: 'map-timeline-icon',
    stylesWrapper: false
  },
  fields: {
    add: {
      events: {
        type: 'array',
        label: 'Events',
        fields: {
          add: {
            title: {
              type: 'string',
              label: 'Title',
              required: true
            },
            icon: {
              type: 'icon',
              label: 'Icon',
              required: true
            },
            description: {
              type: 'string',
              label: 'Description',
              textarea: true
            },
            location: {
              type: 'location',
              label: 'Location',
              required: true
            },
            startDate: {
              type: 'date',
              label: 'Start date',
              required: true
            },
            endDate: {
              type: 'date',
              label: 'End date'
            }
          }
        }
      }
    },
    group: {
      content: {
        label: 'Events',
        fields: ['events']
      }
    }
  }
} satisfies ModuleDefinition;
