export const media = {
  '@apostrophecms/image': {},
  '@apostrophecms/video': {},
  '@apostrophecms/rich-text': {},
  '@apostrophecms/file': {},
  text: {},
  'labeled-text': {},
  embed: {},
  accordion: {},
  icon: {},
  button: {},
  card: {},
  kpi: {},
  skill: {},
  'map-timeline': {},
  separator: {}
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

export const layout = {
  '@apostrophecms/layout': {},
  flex: {},
  container: {},
  absolute: {}
};

export const full = {
  ...column,
  ...layout,
  hero: {}
};

export default full;
