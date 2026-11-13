import type { AposFieldChoice, AposStyleField } from 'apostrophe';

const animationChoices: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Fade in', value: 'animate-fade-in' },
  {
    label: 'Fade in up',
    value: 'animate-fade-in-up'
  },
  {
    label: 'Fade in down',
    value: 'animate-fade-in-down'
  },
  {
    label: 'Fade in left',
    value: 'animate-fade-in-left'
  },
  {
    label: 'Fade in right',
    value: 'animate-fade-in-right'
  },
  {
    label: 'Slide in top',
    value: 'animate-slide-in-top'
  },
  {
    label: 'Slide in bottom',
    value: 'animate-slide-in-bottom'
  },
  {
    label: 'Slide in left',
    value: 'animate-slide-in-left'
  },
  {
    label: 'Slide in right',
    value: 'animate-slide-in-right'
  },
  {
    label: 'Slide up fade',
    value: 'animate-slide-up-fade'
  },
  {
    label: 'Slide rotate in',
    value: 'animate-slide-rotate-in'
  },
  { label: 'Zoom in', value: 'animate-zoom-in' },
  { label: 'Pop', value: 'animate-pop' },
  { label: 'Scale', value: 'animate-scale' },
  {
    label: 'Bounce fade in',
    value: 'animate-bounce-fade-in'
  },
  {
    label: 'Pulse fade in',
    value: 'animate-pulse-fade-in'
  },
  {
    label: 'Blurred fade in',
    value: 'animate-blurred-fade-in'
  },
  {
    label: 'Swing drop in',
    value: 'animate-swing-drop-in'
  },
  {
    label: 'Rotate in',
    value: 'animate-rotate-in'
  },
  { label: 'Roll in', value: 'animate-roll-in' },
  {
    label: 'Flip in x',
    value: 'animate-flip-in-x'
  },
  {
    label: 'Flip in y',
    value: 'animate-flip-in-y'
  },
  {
    label: 'Expand horizontally',
    value: 'animate-expand-horizontally'
  },
  {
    label: 'Expand vertically',
    value: 'animate-expand-vertically'
  },
  { label: 'Bounce', value: 'animate-bounce' },
  { label: 'Bouncing', value: 'animate-bouncing' },
  { label: 'Pulse', value: 'animate-pulse' },
  { label: 'Pulsing', value: 'animate-pulsing' },
  {
    label: 'Heartbeat',
    value: 'animate-heartbeat'
  },
  { label: 'Shake', value: 'animate-shake' },
  { label: 'Wobble', value: 'animate-wobble' },
  { label: 'Jelly', value: 'animate-jelly' },
  { label: 'Tada', value: 'animate-tada' },
  { label: 'Swing', value: 'animate-swing' },
  { label: 'Sway', value: 'animate-sway' },
  { label: 'Jiggle', value: 'animate-jiggle' },
  {
    label: 'Rubber band',
    value: 'animate-rubber-band'
  },
  { label: 'Float', value: 'animate-float' },
  { label: 'Hang', value: 'animate-hang' },
  { label: 'Jump', value: 'animate-jump' },
  { label: 'Tilt', value: 'animate-tilt' },
  { label: 'Skew', value: 'animate-skew' },
  {
    label: 'Skew right',
    value: 'animate-skew-right'
  },
  {
    label: 'Spin clockwise',
    value: 'animate-spin-clockwise'
  },
  {
    label: 'Spin counter clockwise',
    value: 'animate-spin-counter-clockwise'
  },
  {
    label: 'Rotate 90',
    value: 'animate-rotate-90'
  },
  {
    label: 'Rotate 180',
    value: 'animate-rotate-180'
  },
  {
    label: 'Rotate 360',
    value: 'animate-rotate-360'
  },
  {
    label: 'Horizontal bounce',
    value: 'animate-horizontal-bounce'
  },
  {
    label: 'Horizontal vibration',
    value: 'animate-horizontal-vibration'
  },
  {
    label: 'Vertical bounce',
    value: 'animate-vertical-bounce'
  },
  { label: 'Dancing', value: 'animate-dancing' },
  {
    label: 'Rotational wave',
    value: 'animate-rotational-wave'
  },
  {
    label: 'Impulse rotation left',
    value: 'animate-impulse-rotation-left'
  },
  {
    label: 'Impulse rotation right',
    value: 'animate-impulse-rotation-right'
  },
  { label: 'Squeeze', value: 'animate-squeeze' },
  {
    label: 'Contract horizontally',
    value: 'animate-contract-horizontally'
  },
  {
    label: 'Contract vertically',
    value: 'animate-contract-vertically'
  },
  {
    label: 'Flip horizontal',
    value: 'animate-flip-horizontal'
  },
  {
    label: 'Flip vertical',
    value: 'animate-flip-vertical'
  },
  { label: 'Flip x', value: 'animate-flip-x' },
  { label: 'Flip y', value: 'animate-flip-y' }
];

const animationStyles: AposStyleField = {
  type: 'object',
  label: 'Animation',
  options: {
    flat: true
  },
  fields: {
    add: {
      animation: {
        type: 'select',
        label: 'Animation',
        help: 'Plays when the widget enters the viewport.',
        class: true,
        def: '',
        choices: animationChoices
      },
      waitForScroll: {
        type: 'boolean',
        label: 'Wait for scroll',
        help: 'Wait for the user to scroll to the widget before playing the animation.',
        def: true,
        class: 'enable-trig',
        if: { animation: { $exists: true, $ne: '' } }
      },
      delay: {
        type: 'select',
        label: 'Delay',
        def: 'animate-delay-250',
        class: true,
        choices: [
          { label: '0 ms', value: 'animate-delay-0' },
          { label: '250 ms', value: 'animate-delay-250' },
          { label: '500 ms', value: 'animate-delay-500' },
          { label: '750 ms', value: 'animate-delay-750' },
          { label: '1000 ms', value: 'animate-delay-1000' },
          { label: '1250 ms', value: 'animate-delay-1250' },
          { label: '1500 ms', value: 'animate-delay-1500' },
          { label: '1750 ms', value: 'animate-delay-1750' },
          { label: '2000 ms', value: 'animate-delay-2000' }
        ],
        if: { animation: { $exists: true, $ne: '' } }
      }
    }
  }
};

export default animationStyles;

export { animationChoices };
