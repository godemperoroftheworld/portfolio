import type { AposField } from 'apostrophe';
import { link } from './link.ts';

const labelField = (): AposField => ({
  type: 'string',
  label: 'Label',
  required: true
});

const linkTypeField = (): AposField => ({
  ...link.linkType,
  choices: [
    ...link.linkType.choices,
    {
      label: 'Section',
      value: 'section'
    }
  ]
});

const idField = (): AposField => ({
  type: 'string',
  label: 'Section ID',
  help: 'Scroll to the element with this ID on the current page.',
  if: {
    linkType: 'section'
  }
});

export const navLinkFields = {
  label: labelField(),
  ...link,
  linkType: linkTypeField(),
  id: idField(),
  children: {
    type: 'array',
    label: 'Sub-links',
    help: 'Links shown in a dropdown under this item. The parent link still navigates; the arrow button opens the dropdown.',
    min: 0,
    max: 10,
    fields: {
      add: {
        label: labelField(),
        ...link,
        linkType: linkTypeField(),
        id: idField()
      }
    }
  } satisfies AposField
} satisfies Record<string, AposField>;
