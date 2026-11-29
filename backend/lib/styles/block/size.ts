import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../../util/scale.ts';

const widths: AposFieldChoice[] = [
  ...scaleChoices({
    xs: 'max-sm:w-full sm:w-2xs lg:w-xs',
    sm: 'max-sm:w-full sm:w-xs lg:w-sm',
    md: 'max-sm:w-full sm:w-sm lg:w-md',
    lg: 'max-sm:w-full sm:w-md lg:w-lg',
    xl: 'max-sm:w-full sm:w-lg lg:w-xl'
  }),
  { label: 'Full', value: 'w-full' },
  { label: 'Fit', value: 'w-fit' }
];

const widthsStyle: AposStyleField = {
  type: 'select',
  label: 'Width',
  class: true,
  def: '',
  choices: widths
};

const minWidths: AposFieldChoice[] = [
  ...scaleChoices({
    xs: 'max-sm:min-w-full sm:min-w-2xs lg:min-w-xs',
    sm: 'max-sm:min-w-full sm:min-w-xs lg:min-w-sm',
    md: 'max-sm:min-w-full sm:min-w-sm lg:min-w-md',
    lg: 'max-sm:min-w-full sm:min-w-md lg:min-w-lg',
    xl: 'max-sm:min-w-full sm:min-w-lg lg:min-w-xl'
  }),
  { label: 'Full', value: 'min-w-full' },
  { label: 'Fit', value: 'min-w-fit' }
];

const minWidthsStyle: AposStyleField = {
  type: 'select',
  label: 'Min width',
  class: true,
  def: '',
  choices: minWidths
};

const heights: AposFieldChoice[] = [
  ...scaleChoices({
    xs: 'min-h-24 sm:min-h-32 lg:min-h-40',
    sm: 'min-h-32 sm:min-h-48 lg:min-h-64',
    md: 'min-h-48 sm:min-h-64 lg:min-h-96',
    lg: 'min-h-64 sm:min-h-96 lg:min-h-128',
    xl: 'min-h-96 sm:min-h-128 lg:min-h-svh'
  }),
  { label: 'Full', value: 'h-full' },
  { label: 'Fit', value: 'h-fit' }
];

const heightsStyle: AposStyleField = {
  type: 'select',
  label: 'Height',
  class: true,
  def: '',
  choices: heights
};

export {
  widths,
  widthsStyle,
  minWidths,
  minWidthsStyle,
  heights,
  heightsStyle
};
