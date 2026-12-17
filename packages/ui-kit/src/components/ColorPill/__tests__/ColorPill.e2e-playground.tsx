import React from 'react';

import {
  ComponentPlayground,
  ComponentPlaygroundProps,
} from '@ui-kit/tests/e2e/ComponentPlayground';

import { Text, TextPrimaryTheme } from '@ui-kit/components/Text';

import {
  ColorPill,
  ColorPillPrimaryTheme,
  type ColorPillProps,
  type ColorPillThemeType,
} from '..';

type PlaygroundProps = ComponentPlaygroundProps<Partial<ColorPillProps>>;

const LONG_TEXT = 'Presupuesto enviado y pendiente de aprobación';
const LONG_WORD = 'Desproporcionadamente';

const STATUSES = [
  ['In progress', '#98cbff'],
  ['Decision making', '#ffce5a'],
  ['Qualification', '#fff000'],
  ['Contract discussion', '#87f2c0'],
  ['Closed - won', '#ccff66'],
  ['Closed - lost', '#f2f3f4'],
];

const DarkColorPillTheme: ColorPillThemeType = {
  ...ColorPillPrimaryTheme,
  '--crm-ui-kit-color-pill-color': 'var(--crm-ui-kit-color-white)',
  '--crm-ui-kit-color-pill-background-color':
    'var(--crm-ui-kit-color-flush-mahogany)',
};

/** Differs from the pill, so a background that shows through is visible. */
const SURFACE_STYLE: React.CSSProperties = {
  padding: 8,
  background: 'var(--crm-ui-kit-palette-background-primary-disabled)',
};

const NARROW_SURFACE_STYLE: React.CSSProperties = {
  ...SURFACE_STYLE,
  width: 120,
};

const ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
};

export const ColorPillPlaygroundItem = ({
  appearance,
  props,
}: PlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={SURFACE_STYLE}>
        <ColorPill {...p} theme={ColorPillPrimaryTheme}>
          ColorPill
        </ColorPill>
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillStatusesPlaygroundItem = ({
  appearance,
  props,
}: PlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={{ ...SURFACE_STYLE, ...ROW_STYLE }}>
        {STATUSES.map(([name, color]) => (
          <ColorPill
            key={name}
            {...p}
            theme={ColorPillPrimaryTheme}
            backgroundColor={color}
          >
            {name}
          </ColorPill>
        ))}
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillCustomThemePlaygroundItem = ({
  appearance,
  props,
}: PlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={SURFACE_STYLE}>
        <ColorPill {...p} theme={DarkColorPillTheme}>
          ColorPill
        </ColorPill>
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillStretchedPlaygroundItem = ({
  appearance,
  props,
}: PlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={NARROW_SURFACE_STYLE}>
        <ColorPill
          {...p}
          theme={ColorPillPrimaryTheme}
          style={{ width: '100%' }}
        >
          ColorPill
        </ColorPill>
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillEmptyPlaygroundItem = ({
  appearance,
  props,
}: PlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={SURFACE_STYLE}>
        <ColorPill {...p} theme={ColorPillPrimaryTheme} />
      </div>
    )}
  </ComponentPlayground>
);

export const ColorPillOverflowPlaygroundItem = ({
  appearance,
  props,
}: PlaygroundProps) => (
  <ComponentPlayground<Partial<ColorPillProps>>
    appearance={appearance}
    props={props}
  >
    {(p) => (
      <div style={NARROW_SURFACE_STYLE}>
        <ColorPill {...p} theme={ColorPillPrimaryTheme}>
          {LONG_TEXT}
        </ColorPill>

        <div style={{ ...ROW_STYLE, marginTop: 8 }}>
          <Text size="ms" theme={TextPrimaryTheme}>
            Sales
          </Text>
          <ColorPill {...p} theme={ColorPillPrimaryTheme}>
            {LONG_WORD}
          </ColorPill>
        </div>
      </div>
    )}
  </ComponentPlayground>
);
