export const media = {
  '@apostrophecms/image': {},
  '@apostrophecms/video': {},
  '@apostrophecms/rich-text': {},
  '@apostrophecms/file': {},
  text: {},
  embed: {},
  accordion: {},
  icon: {},
  button: {}
};

export const column = {
  ...media,
  flex: {},
  container: {},
  'image-gallery': {},
  'merry-go-round': {}
};

export const full = {
  '@apostrophecms/layout': {},
  ...column,
  hero: {}
};

export default full;
