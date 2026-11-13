import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { colourChoices } from '../../util/colour.ts';
import { scaleChoices } from '../../util/scale.ts';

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

const shadowColor: AposFieldChoice[] = colourChoices('shadow', {
  suffix: '/30'
});

const shadowColorStyle: AposStyleField = {
  type: 'select',
  label: 'Shadow colour',
  class: true,
  def: '',
  choices: shadowColor
};

export { shadow, shadowStyle, shadowColor, shadowColorStyle };
