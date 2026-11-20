import type { AposStyleField } from 'apostrophe';
import animationStyles from './animation.ts';
import flexBoxStyles from './flex.ts';
import backgroundStyles, {
  backgroundColour,
  backgroundOpacity
} from './block/background.ts';
import { borderStyle } from './block/border.ts';
import {
  marginBottomStyle,
  marginTopStyle,
  marginXStyle
} from './block/margin.ts';
import { paddingXStyle, paddingYStyle } from './block/padding.ts';
import { heightsStyle, widthsStyle } from './block/size.ts';
import { colourStyle } from './colour.ts';
import hoverStyles from './hover.ts';
import { gapStyle, gapXStyle, gapYStyle, spacingYStyle } from './spacing.ts';
import { roundedStyle } from './block/round.ts';
import { shadowColorStyle, shadowStyle } from './block/shadow.ts';
import zIndexStyle from './block/layer.ts';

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
  border: borderStyle,
  shadow: shadowStyle,
  shadowColor: shadowColorStyle
});

const spacingStyles = group('Spacing', {
  gap: gapStyle,
  row: gapYStyle,
  column: gapXStyle,
  between: spacingYStyle
});

const layerStyles = group('Layer', {
  zIndex: zIndexStyle
});

export {
  animationStyles,
  backgroundColour,
  backgroundOpacity,
  backgroundStyles,
  borderStyle,
  colourStyle,
  gapStyle,
  gapXStyle,
  gapYStyle,
  heightsStyle,
  hoverStyles,
  layerStyles,
  marginBottomStyle,
  marginStyles,
  marginTopStyle,
  marginXStyle,
  marginYStyles,
  paddingStyles,
  paddingXStyle,
  paddingYStyle,
  roundedStyle,
  shadowColorStyle,
  shadowStyle,
  sizeStyles,
  spacingStyles,
  spacingYStyle,
  widthsStyle,
  zIndexStyle,
  appearanceStyles,
  flexBoxStyles
};
