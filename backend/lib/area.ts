export const media = {
  '@apostrophecms/image': {},
  '@apostrophecms/video': {},
  '@apostrophecms/rich-text': {},
  '@apostrophecms/file': {},
  text: {},
  embed: {}
};

export const column = {
  ...media,
  button: {},
  flex: {},
  container: {},
  'image-gallery': {},
  accordion: {},
  icon: {}
};

export const full = {
  '@apostrophecms/layout': {},
  ...column,
  hero: {}
};

export default full;
