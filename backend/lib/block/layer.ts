import type { AposStyleField } from 'apostrophe';

const zIndexStyle: AposStyleField = {
  type: 'select',
  label: 'Z-index',
  class: true,
  def: '',
  choices: [
    { label: 'Default', value: '' },
    { label: '1', value: 'relative z-1' },
    { label: '2', value: 'relative z-2' },
    { label: '5', value: 'relative z-5' },
    { label: '10', value: 'relative z-10' }
  ]
};

export default zIndexStyle;
