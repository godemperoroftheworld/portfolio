import type { AposStyleField } from 'apostrophe';

const carouselAlignmentStyle: AposStyleField = {
  type: 'select',
  label: 'Carousel alignment',
  def: 'carousel-start',
  choices: [
    { label: 'Start', value: 'carousel-start' },
    { label: 'Center', value: 'carousel-center' },
    { label: 'End', value: 'carousel-end' }
  ]
};

export { carouselAlignmentStyle };
