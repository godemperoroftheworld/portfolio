import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../../util/scale.ts';

const paddingsX: AposFieldChoice[] = scaleChoices({
  xs: 'px-1 sm:px-2 lg:px-3',
  sm: 'px-2 sm:px-3 lg:px-4',
  md: 'px-4 sm:px-6 lg:px-8',
  lg: 'px-6 sm:px-8 lg:px-12',
  xl: 'px-8 sm:px-12 lg:px-16'
});

const paddingsY: AposFieldChoice[] = scaleChoices({
  xs: 'py-1 sm:py-2 lg:py-3',
  sm: 'py-2 sm:py-3 lg:py-4',
  md: 'py-4 sm:py-6 lg:py-8',
  lg: 'py-6 sm:py-8 lg:py-12',
  xl: 'py-8 sm:py-12 lg:py-16'
});

const paddingXStyle: AposStyleField = {
  type: 'select',
  label: 'Horizontal',
  class: true,
  def: '',
  choices: paddingsX
};

const paddingYStyle: AposStyleField = {
  type: 'select',
  label: 'Vertical',
  class: true,
  def: '',
  choices: paddingsY
};

export { paddingsX, paddingsY, paddingXStyle, paddingYStyle };
