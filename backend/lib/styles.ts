import type { AposStyleField } from 'apostrophe';
import { marginBottomStyle, marginTopStyle, marginXStyle } from './margin.js';
import { paddingXStyle, paddingYStyle } from './padding.js';
import { heightsStyle, widthsStyle } from './size.js';
import { gapStyle, gapXStyle, gapYStyle, spacingYStyle } from './spacing.js';
import { roundedStyle } from './round.js';
import { shadowColorStyle, shadowStyle } from './shadow.js';
import zIndexStyle from './layer.js';

function group(
  label: string,
  add: Record<string, AposStyleField>
): AposStyleField {
  return {
    type: 'object',
    label,
    options: {
      flat: true
    },
    fields: {
      add
    }
  };
}

const marginStyles = group('Margin', {
  top: marginTopStyle,
  bottom: marginBottomStyle,
  x: marginXStyle
});

const marginYStyles = group('Margin', {
  top: marginTopStyle,
  bottom: marginBottomStyle
});

const paddingStyles = group('Padding', {
  x: paddingXStyle,
  y: paddingYStyle
});

const sizeStyles = group('Size', {
  width: widthsStyle,
  height: heightsStyle
});

const appearanceStyles = group('Appearance', {
  round: roundedStyle,
  shadow: shadowStyle,
  shadowColor: shadowColorStyle
});

const gapStyles = group('Spacing', {
  gap: gapStyle,
  row: gapYStyle,
  column: gapXStyle
});

const stackStyles = group('Spacing', {
  between: spacingYStyle
});

const layerStyles = group('Layer', {
  zIndex: zIndexStyle
});

export {
  marginStyles,
  marginYStyles,
  paddingStyles,
  sizeStyles,
  appearanceStyles,
  gapStyles,
  stackStyles,
  layerStyles
};
