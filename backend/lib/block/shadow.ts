import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../util/scale.ts';

const shadow: AposFieldChoice[] = scaleChoices({
  xs: 'shadow-xs',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl'
});

const shadowStyle: AposStyleField = {
  type: 'select',
  label: 'Shadow',
  class: true,
  def: '',
  choices: shadow
};

const shadowColor: AposFieldChoice[] = [
  { label: 'Default', value: '' },
  { label: 'Base', value: 'shadow-base-200/20' },
  { label: 'Accent', value: 'shadow-accent/20' }
];

const shadowColorStyle: AposStyleField = {
  type: 'select',
  label: 'Shadow colour',
  class: true,
  def: '',
  choices: shadowColor
};

export { shadow, shadowStyle, shadowColor, shadowColorStyle };
