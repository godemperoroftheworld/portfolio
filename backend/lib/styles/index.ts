import type { AposStyleField } from 'apostrophe';
import animationStyles from './animation.ts';
import flexBoxStyles, { flexItemStyles } from './flex.ts';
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
import { heightsStyle, minWidthsStyle, widthsStyle } from './block/size.ts';
import { colourStyle } from './colour.ts';
import hoverStyles from './hover.ts';
import { gapStyle, gapXStyle, gapYStyle, spacingYStyle } from './spacing.ts';
import { roundedStyle } from './block/round.ts';
import { shadowColorStyle, shadowStyle } from './block/shadow.ts';
import zIndexStyle from './block/layer.ts';
import {
  fontStyle,
  fonts,
  fontWeightStyle,
  fontWeights,
  textSizes,
  textSizeStyle
} from './typography.ts';

function groupStyles(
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

const marginStyles = groupStyles('Margin', {
  top: marginTopStyle,
  bottom: marginBottomStyle,
  x: marginXStyle
});

const marginYStyles = groupStyles('Margin', {
  top: marginTopStyle,
  bottom: marginBottomStyle
});

const paddingStyles = groupStyles('Padding', {
  x: paddingXStyle,
  y: paddingYStyle
});

const sizeStyles = groupStyles('Size', {
  width: widthsStyle,
  minWidth: minWidthsStyle,
  height: heightsStyle
});

const appearanceStyles = groupStyles('Appearance', {
  round: roundedStyle,
  border: borderStyle,
  shadow: shadowStyle,
  shadowColor: shadowColorStyle
});

const spacingStyles = groupStyles('Spacing', {
  gap: gapStyle,
  row: gapYStyle,
  column: gapXStyle,
  between: spacingYStyle
});

const layerStyles = groupStyles('Layer', {
  zIndex: zIndexStyle
});

export {
  groupStyles,
  animationStyles,
  backgroundColour,
  backgroundOpacity,
  backgroundStyles,
  borderStyle,
  colourStyle,
  fontStyle,
  fonts,
  fontWeightStyle,
  fontWeights,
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
  minWidthsStyle,
  paddingStyles,
  paddingXStyle,
  paddingYStyle,
  roundedStyle,
  shadowColorStyle,
  shadowStyle,
  sizeStyles,
  spacingStyles,
  spacingYStyle,
  textSizes,
  textSizeStyle,
  widthsStyle,
  zIndexStyle,
  appearanceStyles,
  flexBoxStyles,
  flexItemStyles
};
