import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { CanvasCentered } from '@storybook-utils/constants';

import { i18n } from '@i18n';

import {
  ColorPill,
  ColorPillSmallTheme,
  ColorPillTheme,
  type ColorPillThemeType,
} from '..';

const BACKGROUND_KEY = '--crm-ui-kit-color-pill-background-color';

const withStageColor = (
  theme: ColorPillThemeType,
  color: string
): ColorPillThemeType => ({ ...theme, [BACKGROUND_KEY]: color });

const ContractStageTheme = withStageColor(ColorPillTheme, '#FFCE5A');

const SmallContractStageTheme = withStageColor(ColorPillSmallTheme, '#FFCE5A');

const ClosedWonStageTheme = withStageColor(ColorPillTheme, '#87F2C0');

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
    color ? withStageColor(theme, color) : theme,
  ]);

const STAGE_THEMES = [
  createStageThemes(ColorPillTheme),
  createStageThemes(ColorPillSmallTheme),
];

const themeMap = {
  ColorPillTheme,
  ColorPillSmallTheme,
};

const USAGE = `
import { ColorPill, ColorPillTheme } from '@kommo-crm/crm-react-ui-kit/ColorPill';

const ContractStageTheme = {
  ...ColorPillTheme,
  '--crm-ui-kit-color-pill-background-color': '#FFCE5A',
};

function App() {
  return (
    <ColorPill theme={ContractStageTheme}>${i18n.t('Contract discussion')}</ColorPill>
  );
}
`;

const ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
};

const COLUMN_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
};

const NARROW_PARENT_STYLE: React.CSSProperties = {
  display: 'flex',
  width: 150,
  padding: 6,
  border: '1px dashed var(--crm-ui-kit-palette-border-default)',
};

const meta = {
  title: 'Components/ColorPill',
  parameters: {
    ...CanvasCentered,
    docs: {
      source: { code: USAGE, language: 'jsx' },
    },
  },
  component: ColorPill,
  argTypes: {
    theme: {
      control: 'select',
      options: Object.keys(themeMap),
      mapping: themeMap,
    },
    children: { control: 'text' },
  },
  args: {
    theme: ContractStageTheme,
    children: i18n.t('Contract discussion'),
  },
} satisfies Meta<typeof ColorPill>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StageColors: Story = {
  parameters: { controls: { exclude: /^(theme|children)$/ } },
  render: (props) => (
    <div style={COLUMN_STYLE}>
      {STAGE_THEMES.map((stages, index) => (
        <div key={index} style={ROW_STYLE}>
          {stages.map(([name, theme]) => (
            <ColorPill key={name} {...props} theme={theme}>
              {i18n.t(name)}
            </ColorPill>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Ellipsis: Story = {
  parameters: { controls: { exclude: /^theme$/ } },
  args: { children: i18n.t('Long text that will be truncated.') },
  render: (props) => (
    <div style={COLUMN_STYLE}>
      <div style={NARROW_PARENT_STYLE}>
        <ColorPill {...props} theme={SmallContractStageTheme} />
      </div>
      <div style={NARROW_PARENT_STYLE}>
        <ColorPill {...props} theme={ClosedWonStageTheme} />
      </div>
    </div>
  ),
};

export const ColorPillThemeStory: Story = {
  tags: ['!dev'],
  args: { theme: ColorPillTheme, children: i18n.t('ColorPill') },
};

export const ColorPillSmallThemeStory: Story = {
  tags: ['!dev'],
  args: { theme: ColorPillSmallTheme, children: i18n.t('ColorPill') },
};
