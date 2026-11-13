import type { AposFieldChoice, AposStyleField } from 'apostrophe';
import { colourChoices } from '../util/colour.ts';

const colour: AposFieldChoice[] = colourChoices('text', {
  includeContent: true,
  faded: true
});

const colourStyle: AposStyleField = {
  type: 'select',
  label: 'Colour',
  class: true,
  def: '',
  choices: colour
};

export { colourStyle };
