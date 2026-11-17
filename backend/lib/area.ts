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

export const content = {
  ...media,
  'image-gallery': {},
  'merry-go-round': {}
};

export const column = {
  ...media,
  flex: {}
};

export const full = {
  '@apostrophecms/layout': {},
  ...column,
  card: {},
  container: {},
  hero: {}
};

export default full;
