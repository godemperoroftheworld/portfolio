import type { AposStyleField } from 'apostrophe';
import {
  marginBottomStyle,
  marginTopStyle,
  marginXStyle
} from './block/margin.ts';
import { paddingXStyle, paddingYStyle } from './block/padding.ts';
import { heightsStyle, widthsStyle } from './block/size.ts';
import {
  gapStyle,
  gapXStyle,
  gapYStyle,
  spacingYStyle
} from './layout/spacing.ts';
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
