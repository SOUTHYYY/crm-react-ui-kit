import React from 'react';

import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@ui-kit/tests/e2e/ComponentPlayground';

import {
  ColorPill,
  ColorPillSmallTheme,
  ColorPillTheme,
  type ColorPillProps,
  type ColorPillThemeType,
} from '..';

const LONG_TEXT_ES = 'Esperando la confirmación del cliente';
const LONG_TEXT_PT = 'Solicitação de orçamento em andamento';
const LONG_WORD = 'Otorrinolaringologista';

/**
 * Stages of the examples in the design; the first one has the theme color.
 */
const STAGE_COLORS: Array<[string, string | null]> = [
  ['ColorPill', null],
  ['Contract discussion', '#FFCE5A'],
  ['Initial contact', '#FFF000'],
  ['Closed - won', '#87F2C0'],
  ['Paid', '#CCFF66'],
  ['Draft', '#F2F3F4'],
];

/**
 * Builds one theme per stage color once, as a consumer does.
 */
const createStageThemes = (
  theme: ColorPillThemeType
): Array<[string, ColorPillThemeType]> =>
  STAGE_COLORS.map(([name, color]) => [
    name,
    color
      ? { ...theme, '--crm-ui-kit-color-pill-background-color': color }
      : theme,
  ]);

const STAGE_THEMES = {
  ColorPillTheme: createStageThemes(ColorPillTheme),
  ColorPillSmallTheme: createStageThemes(ColorPillSmallTheme),
};

/**
 * Background of the frame under the pill, as in the examples of the design.
 */
const FIELD_STYLE: React.CSSProperties = {
  padding: 8,
  background: 'var(--crm-ui-kit-palette-background-primary-disabled)',
};

const NARROW_FIELD_STYLE: React.CSSProperties = {
  ...FIELD_STYLE,
  width: 120,
};

const ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 4,
};

const STRETCHED_STYLE: React.CSSProperties = { width: '100%' };

interface ColorPillPlaygroundProps
  extends ComponentPlaygroundProps<Partial<ColorPillProps>> {
  /**
   * Theme of every pill of the item.
   */
  theme: ColorPillThemeType;
}

interface ColorPillStageColorsPlaygroundProps
  extends ComponentPlaygroundProps<Partial<ColorPillProps>> {
  /**
   * Theme that the stage colors are laid over. A name, not the object:
   * Playwright copies the props of a mounted component.
   */
  themeName: keyof typeof STAGE_THEMES;
}

export const ColorPillPlaygroundItem = ({
  appearance,
  props,
  theme,
}: ColorPillPlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {({ children = 'ColorPill', ...p }) => (
      <div style={FIELD_STYLE}>
        <ColorPill {...p} theme={theme} data-testid="color-pill">
          {children}
        </ColorPill>
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillStageColorsPlaygroundItem = ({
  appearance,
  props,
  themeName,
}: ColorPillStageColorsPlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={{ ...FIELD_STYLE, ...ROW_STYLE }}>
        {STAGE_THEMES[themeName].map(([name, stageTheme]) => (
          <ColorPill
            key={name}
            {...p}
            theme={stageTheme}
            data-testid="color-pill"
          >
            {name}
          </ColorPill>
        ))}
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillEllipsisPlaygroundItem = ({
  appearance,
  props,
  theme,
}: ColorPillPlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={NARROW_FIELD_STYLE}>
        <ColorPill {...p} theme={theme} data-testid="color-pill">
          {LONG_TEXT_ES}
        </ColorPill>
        <ColorPill {...p} theme={theme} data-testid="color-pill">
          {LONG_WORD}
        </ColorPill>

        <div style={{ ...ROW_STYLE, marginTop: 4 }}>
          <ColorPill {...p} theme={theme} data-testid="color-pill">
            {LONG_WORD}
          </ColorPill>
          <ColorPill {...p} theme={theme} data-testid="color-pill">
            {LONG_TEXT_PT}
          </ColorPill>
        </div>
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillStretchedPlaygroundItem = ({
  appearance,
  props,
  theme,
}: ColorPillPlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={NARROW_FIELD_STYLE}>
        <ColorPill
          {...p}
          theme={theme}
          style={STRETCHED_STYLE}
          data-testid="color-pill"
        >
          ColorPill
        </ColorPill>
      </div>
    )}
  </ComponentPlayground>
);
