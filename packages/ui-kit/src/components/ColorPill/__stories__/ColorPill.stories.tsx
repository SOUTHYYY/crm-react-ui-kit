import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { CanvasCentered } from '@storybook-utils/constants';

import { i18n } from '@i18n';

import { ColorPill, ColorPillPrimaryTheme, type ColorPillProps } from '..';

const sizes: Array<NonNullable<ColorPillProps['size']>> = ['s', 'm'];

const statuses = [
  { name: i18n.t('In progress'), color: '#98cbff' },
  { name: i18n.t('Decision making'), color: '#ffce5a' },
  { name: i18n.t('Qualification'), color: '#fff000' },
  { name: i18n.t('Contract discussion'), color: '#87f2c0' },
  { name: i18n.t('Closed - won'), color: '#ccff66' },
  { name: i18n.t('Closed - lost'), color: '#f2f3f4' },
];

const themeMap = {
  ColorPillPrimaryTheme,
};

const USAGE = `
import {
  ColorPill,
  ColorPillPrimaryTheme,
} from '@kommo-crm/crm-react-ui-kit/ColorPill';

function App() {
  return (
    <ColorPill theme={ColorPillPrimaryTheme} backgroundColor="#98cbff">
      ${i18n.t('In progress')}
    </ColorPill>
  );
}
`;

const ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8,
};

const meta = {
  title: 'Components/ColorPill',
  parameters: {
    ...CanvasCentered,
    docs: {
      source: {
        code: USAGE,
        language: 'jsx',
      },
    },
  },
  component: ColorPill,
  argTypes: {
    theme: {
      control: 'select',
      options: Object.keys(themeMap),
      mapping: themeMap,
    },
    size: { control: 'inline-radio', options: sizes },
    backgroundColor: { control: 'color' },
    children: { control: 'text' },
    title: { control: 'text' },
  },
  args: {
    theme: ColorPillPrimaryTheme,
    size: 'm',
    backgroundColor: '#98cbff',
    children: i18n.t('In progress'),
  },
} satisfies Meta<typeof ColorPill>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  parameters: {
    controls: { exclude: /size/ },
  },
  render: (props) => (
    <div style={ROW_STYLE}>
      {sizes.map((size) => (
        <ColorPill key={size} {...props} size={size} />
      ))}
    </div>
  ),
};

export const Colors: Story = {
  parameters: {
    controls: { exclude: /backgroundColor|children|title/ },
  },
  render: (props) => (
    <div style={ROW_STYLE}>
      {statuses.map(({ name, color }) => (
        <ColorPill key={name} {...props} backgroundColor={color}>
          {name}
        </ColorPill>
      ))}
    </div>
  ),
};

export const Ellipsis: Story = {
  args: {
    children: i18n.t('Long text that will be truncated.'),
  },
  render: (props) => (
    <div style={{ width: 120 }}>
      <ColorPill {...props} />
    </div>
  ),
};

export const ColorPillPrimary: Story = {
  tags: ['!dev'],
  args: { theme: ColorPillPrimaryTheme, backgroundColor: undefined },
};
