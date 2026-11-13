import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { scaleChoices } from '../../util/scale.ts';

const marginTop: AposFieldChoice[] = scaleChoices({
  xs: 'mt-1! sm:mt-2! lg:mt-3!',
  sm: 'mt-2! sm:mt-3! lg:mt-4!',
  md: 'mt-4! sm:mt-6! lg:mt-8!',
  lg: 'mt-6! sm:mt-8! lg:mt-12!',
  xl: 'mt-8! sm:mt-12! lg:mt-16!'
});

const marginBottom: AposFieldChoice[] = scaleChoices({
  xs: 'mb-1! sm:mb-2! lg:mb-3!',
  sm: 'mb-2! sm:mb-3! lg:mb-4!',
  md: 'mb-4! sm:mb-6! lg:mb-8!',
  lg: 'mb-6! sm:mb-8! lg:mb-12!',
  xl: 'mb-8! sm:mb-12! lg:mb-16!'
});

const marginX: AposFieldChoice[] = [
  ...scaleChoices({
    xs: 'mx-1! sm:mx-2! lg:mx-3!',
    sm: 'mx-2! sm:mx-3! lg:mx-4!',
    md: 'mx-4! sm:mx-6! lg:mx-8!',
    lg: 'mx-6! sm:mx-8! lg:mx-12!',
    xl: 'mx-8! sm:mx-12! lg:mx-16!'
  }),
  { label: 'Centre', value: 'mx-auto' }
];

const marginTopStyle: AposStyleField = {
  type: 'select',
  label: 'Top',
  class: true,
  def: '',
  choices: marginTop
};

const marginBottomStyle: AposStyleField = {
  type: 'select',
  label: 'Bottom',
  class: true,
  def: '',
  choices: marginBottom
};

const marginXStyle: AposStyleField = {
  type: 'select',
  label: 'Horizontal',
  class: true,
  def: '',
  choices: marginX
};

export {
  marginTop,
  marginBottom,
  marginX,
  marginTopStyle,
  marginBottomStyle,
  marginXStyle
};
