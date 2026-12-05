import type { AposFieldChoice, AposStyleField } from 'apostrophe';

const whenChoices: AposFieldChoice[] = [
  {
    label: 'Never',
    value: ''
  },
  {
    label: 'When linked',
    value: 'hover-linked'
  },
  {
    label: 'Always',
    value: 'hover-always'
  }
];

const effectChoices: AposFieldChoice[] = [
  { label: 'Lift', value: 'transition hover-trigger:-translate-y-1' },
  { label: 'Slide', value: 'transition hover-trigger:translate-x-1' },
  { label: 'Scale', value: 'transition hover-trigger:scale-105' },
  {
    label: 'Scale and Lift',
    value: 'transition hover-trigger:-translate-y-0.5 hover-trigger:scale-103'
  },
  { label: 'Brighten', value: 'transition hover-trigger:brightness-110' }
];

const easingChoices: AposFieldChoice[] = [
  { label: 'Ease Out (Default)', value: 'ease-out' },
  { label: 'Ease In-Out', value: 'ease-in-out' },
  { label: 'Ease In', value: 'ease-in' },
  { label: 'Linear', value: 'ease-linear' }
];

const durationChoices: AposFieldChoice[] = [
  { label: 'Fast (150ms)', value: 'duration-150' },
  { label: 'Normal (300ms)', value: 'duration-300' },
  { label: 'Slow (500ms)', value: 'duration-500' }
];

const hoverStyles: AposStyleField = {
  type: 'object',
  label: 'Hover',
  options: {
    flat: true
  },
  fields: {
    add: {
      when: {
        type: 'select',
        label: 'Show hover',
        help: 'When linked only applies the effect if this widget has a link.',
        class: true,
        def: 'hover-linked',
        choices: whenChoices
      },
      effect: {
        type: 'select',
        label: 'Effect',
        class: true,
        def: 'transition hover-trigger:-translate-y-1',
        choices: effectChoices,
        if: { when: { $exists: true, $ne: '' } }
      },
      easing: {
        type: 'select',
        label: 'Easing',
        class: true,
        def: 'ease-out',
        choices: easingChoices,
        if: { when: { $exists: true, $ne: '' } }
      },
      duration: {
        type: 'select',
        label: 'Duration',
        class: true,
        def: 'duration-300',
        choices: durationChoices,
        if: { when: { $exists: true, $ne: '' } }
      }
    }
  }
};

export default hoverStyles;
