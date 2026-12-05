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
  separator: {}
};

export const content = {
  ...media,
  'image-gallery': {},
  'merry-go-round': {},
  'map-timeline': {},
  carousel: {}
};

export const column = {
  ...content,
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
