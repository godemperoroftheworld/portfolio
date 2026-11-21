import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../util/scale.ts';

const textSizes: AposFieldChoice[] = scaleChoices({
  xs: 'text-sm sm:text-base',
  sm: 'text-base sm:text-lg',
  md: 'text-lg sm:text-xl',
  lg: 'text-3xl sm:text-4xl lg:text-5xl',
  xl: 'text-4xl sm:text-5xl lg:text-6xl'
});

const textSizeStyle: AposStyleField = {
  type: 'select',
  label: 'Size',
  class: true,
  def: '',
  choices: textSizes
};

const fonts: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Heading', value: 'font-heading' },
  { label: 'Body', value: 'font-body' },
  { label: 'Accent', value: 'font-accent' },
  { label: 'Monospace', value: 'font-mono' }
];

const fontStyle: AposStyleField = {
  type: 'select',
  label: 'Font',
  class: true,
  def: '',
  choices: fonts
};

const fontWeights: AposFieldChoice[] = [
  { label: 'Thin', value: 'font-thin' },
  { label: 'Extra light', value: 'font-extralight' },
  { label: 'Light', value: 'font-light' },
  { label: 'Normal', value: 'font-normal' },
  { label: 'Medium', value: 'font-medium' },
  { label: 'Semibold', value: 'font-semibold' },
  { label: 'Bold', value: 'font-bold' },
  { label: 'Extra bold', value: 'font-extrabold' },
  { label: 'Black', value: 'font-black' }
];

const fontWeightStyle: AposStyleField = {
  type: 'select',
  label: 'Weight',
  class: true,
  def: 'font-normal',
  choices: fontWeights
};

export {
  fontStyle,
  fonts,
  fontWeightStyle,
  fontWeights,
  textSizes,
  textSizeStyle
};
