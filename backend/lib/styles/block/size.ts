import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../../util/scale.ts';

const widths: AposFieldChoice[] = scaleChoices({
  xs: 'w-full sm:w-1/4',
  sm: 'w-full sm:w-1/3',
  md: 'w-full sm:w-1/2',
  lg: 'w-full sm:w-2/3',
  xl: 'w-full'
});

const widthsStyle: AposStyleField = {
  type: 'select',
  label: 'Width',
  class: true,
  def: '',
  choices: widths
};

const heights: AposFieldChoice[] = scaleChoices({
  xs: 'min-h-24 sm:min-h-32 lg:min-h-40',
  sm: 'min-h-32 sm:min-h-48 lg:min-h-64',
  md: 'min-h-48 sm:min-h-64 lg:min-h-96',
  lg: 'min-h-64 sm:min-h-96 lg:min-h-128',
  xl: 'min-h-96 sm:min-h-128 lg:min-h-svh'
});

const heightsStyle: AposStyleField = {
  type: 'select',
  label: 'Height',
  class: true,
  def: '',
  choices: heights
};

export { widths, widthsStyle, heights, heightsStyle };
