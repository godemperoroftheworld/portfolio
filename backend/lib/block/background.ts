import { AposStyleField } from 'apostrophe';

const backgroundType: AposStyleField = {
  type: 'select',
  label: 'Background type',
  def: '',
  choices: [
    { label: 'Default', value: '' },
    { label: 'Solid', value: 'solid' },
    { label: 'Gradient', value: 'gradient' },
    { label: 'Image', value: 'image' }
  ]
};

function backgroundColour(alphaString = '--bg-alpha'): AposStyleField {
  return {
    type: 'select',
    label: 'Background',
    class: true,
    def: '',
    choices: [
      { label: 'Default', value: '' },
      { label: 'Base 100', value: `bg-base-100/(${alphaString})` },
      { label: 'Base 200', value: `bg-base-200/(${alphaString})` },
      { label: 'Base 300', value: `bg-base-300/(${alphaString})` },
      { label: 'Accent', value: `bg-accent/(${alphaString})` }
    ],
    if: { backgroundType: 'solid' }
  };
}
const backgroundOpacity: AposStyleField = {
  type: 'range',
  label: 'Opacity',
  min: 0,
  max: 100,
  def: 100,
  property: '--bg-alpha',
  unit: '%',
  if: {
    backgroundType: { $ne: 'image' }
  }
};

const backgroundGradientType: AposStyleField = {
  type: 'select',
  label: 'Gradient Type',
  class: true,
  def: '',
  choices: [
    { label: 'Default', value: '' },
    { label: 'To top', value: 'bg-linear-to-t' },
    { label: 'To right', value: 'bg-linear-to-r' },
    { label: 'To bottom', value: 'bg-linear-to-b' },
    { label: 'To left', value: 'bg-linear-to-l' },
    { label: 'Radial', value: 'bg-radial' }
  ],
  if: { backgroundType: 'gradient' }
};
const backgroundStartColour: AposStyleField = {
  type: 'select',
  label: 'Start colour',
  class: true,
  def: '',
  choices: [
    { label: 'Default', value: '' },
    { label: 'Base 100', value: 'from-base-100' },
    { label: 'Base 200', value: 'from-base-200' },
    { label: 'Base 300', value: 'from-base-300' },
    { label: 'Accent', value: 'from-accent' },
    { label: 'Transparent', value: 'from-transparent' }
  ],
  if: { backgroundType: 'gradient' }
};
const backgroundStartPosition: AposStyleField = {
  type: 'range',
  label: 'Start position',
  min: 0,
  max: 100,
  def: 0,
  property: '--tw-gradient-from-position',
  unit: '%',
  if: { backgroundType: 'gradient' }
};
const backgroundEndColour: AposStyleField = {
  type: 'select',
  label: 'End colour',
  class: true,
  def: '',
  choices: [
    { label: 'Default', value: '' },
    { label: 'Base 100', value: 'to-base-100' },
    { label: 'Base 200', value: 'to-base-200' },
    { label: 'Base 300', value: 'to-base-300' },
    { label: 'Accent', value: 'to-accent' },
    { label: 'Transparent', value: 'to-transparent' }
  ],
  if: { backgroundType: 'gradient' }
};
const backgroundEndPosition: AposStyleField = {
  type: 'range',
  label: 'End position',
  min: 0,
  max: 100,
  def: 100,
  property: '--tw-gradient-to-position',
  unit: '%',
  if: { backgroundType: 'gradient' }
};

const backgroundPosition: AposStyleField = {
  type: 'object',
  label: 'Position',
  property: '--tw-gradient-position',
  valueTemplate: 'at %x% %y% in oklab',
  options: {
    flat: true
  },
  fields: {
    add: {
      x: {
        type: 'range',
        label: 'Horizontal',
        min: 0,
        max: 100,
        def: 50,
        unit: '%'
      },
      y: {
        type: 'range',
        label: 'Vertical',
        min: 0,
        max: 100,
        def: 50,
        unit: '%'
      }
    }
  },
  if: {
    backgroundType: 'gradient',
    backgroundGradientType: { $in: ['bg-radial', 'bg-conic'] }
  }
};
const backgroundImage: AposStyleField = {
  type: 'object',
  label: 'Image',
  options: {
    flat: true
  },
  fields: {
    add: {
      _image: {
        type: 'relationship',
        label: 'Image',
        withType: '@apostrophecms/image',
        max: 1
      }
    }
  },
  if: { backgroundType: 'image' }
};

const backgroundStyles: AposStyleField = {
  type: 'object',
  label: 'Background',
  options: {
    flat: true
  },
  fields: {
    add: {
      backgroundType,
      backgroundColour: backgroundColour(),
      backgroundOpacity,
      backgroundGradientType,
      backgroundStartColour,
      backgroundStartPosition,
      backgroundEndColour,
      backgroundEndPosition,
      backgroundPosition,
      backgroundImage
    }
  }
};
export default backgroundStyles;

export {
  backgroundType,
  backgroundColour,
  backgroundOpacity,
  backgroundGradientType,
  backgroundStartColour,
  backgroundStartPosition,
  backgroundEndColour,
  backgroundEndPosition,
  backgroundImage,
  backgroundPosition
};
