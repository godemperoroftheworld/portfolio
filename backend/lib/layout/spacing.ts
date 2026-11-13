import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../util/scale.ts';

const gaps: AposFieldChoice[] = scaleChoices({
  xs: 'gap-1 sm:gap-2 lg:gap-3',
  sm: 'gap-2 sm:gap-3 lg:gap-4',
  md: 'gap-4 sm:gap-6 lg:gap-8',
  lg: 'gap-6 sm:gap-8 lg:gap-12',
  xl: 'gap-8 sm:gap-12 lg:gap-16'
});

const gapsX: AposFieldChoice[] = scaleChoices({
  xs: 'gap-x-1 sm:gap-x-2 lg:gap-x-3',
  sm: 'gap-x-2 sm:gap-x-3 lg:gap-x-4',
  md: 'gap-x-4 sm:gap-x-6 lg:gap-x-8',
  lg: 'gap-x-6 sm:gap-x-8 lg:gap-x-12',
  xl: 'gap-x-8 sm:gap-x-12 lg:gap-x-16'
});

const gapsY: AposFieldChoice[] = scaleChoices({
  xs: 'gap-y-1 sm:gap-y-2 lg:gap-y-3',
  sm: 'gap-y-2 sm:gap-y-3 lg:gap-y-4',
  md: 'gap-y-4 sm:gap-y-6 lg:gap-y-8',
  lg: 'gap-y-6 sm:gap-y-8 lg:gap-y-12',
  xl: 'gap-y-8 sm:gap-y-12 lg:gap-y-16'
});

const spacingY: AposFieldChoice[] = scaleChoices({
  xs: 'stack-y-1 sm:stack-y-2 lg:stack-y-3',
  sm: 'stack-y-2 sm:stack-y-3 lg:stack-y-4',
  md: 'stack-y-4 sm:stack-y-6 lg:stack-y-8',
  lg: 'stack-y-6 sm:stack-y-8 lg:stack-y-12',
  xl: 'stack-y-8 sm:stack-y-12 lg:stack-y-16'
});

const gapStyle: AposStyleField = {
  type: 'select',
  label: 'Gap',
  class: true,
  def: '',
  choices: gaps
};

const gapXStyle: AposStyleField = {
  type: 'select',
  label: 'Column gap',
  class: true,
  def: '',
  choices: gapsX
};

const gapYStyle: AposStyleField = {
  type: 'select',
  label: 'Row gap',
  class: true,
  def: '',
  choices: gapsY
};

const spacingYStyle: AposStyleField = {
  type: 'select',
  label: 'Between children',
  class: true,
  def: '',
  choices: spacingY
};

export {
  gaps,
  gapStyle,
  gapsX,
  gapXStyle,
  gapsY,
  gapYStyle,
  spacingY,
  spacingYStyle
};
