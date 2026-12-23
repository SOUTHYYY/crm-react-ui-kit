import React from 'react';
import { render, screen } from '@testing-library/react';

import { itFollowsComponentContract } from '@ui-kit/tests/unit/itFollowsComponentContract';

import { ColorPill, ColorPillPrimaryTheme, type ColorPillProps } from '..';

import '@testing-library/jest-dom';

const TEST_ID = 'ColorPill';

const STATUS = 'Contract discussion';

const renderColorPill = ({
  children = STATUS,
  ...props
}: Partial<ColorPillProps> = {}) => {
  render(
    <ColorPill theme={ColorPillPrimaryTheme} data-testid={TEST_ID} {...props}>
      {children}
    </ColorPill>
  );

  return screen.getByTestId(TEST_ID);
};

describe('ColorPill', () => {
  itFollowsComponentContract({
    component: ColorPill,
    displayName: 'ColorPill',
    props: { theme: ColorPillPrimaryTheme, children: STATUS },
  });

  describe('backgroundColor', () => {
    it('should set the background variable on the root', () => {
      const pill = renderColorPill({ backgroundColor: '#FFCE5A' });

      expect(
        pill.style.getPropertyValue('--crm-ui-kit-color-pill-background-color')
      ).toBe('#FFCE5A');
    });

    it('should keep the style of the consumer', () => {
      const pill = renderColorPill({
        backgroundColor: '#FFCE5A',
        style: { width: '100%' },
      });

      expect(pill).toHaveStyle({ width: '100%' });
      expect(
        pill.style.getPropertyValue('--crm-ui-kit-color-pill-background-color')
      ).toBe('#FFCE5A');
    });

    it('should give way to the background variable in the style', () => {
      const pill = renderColorPill({
        backgroundColor: '#FFCE5A',
        style: {
          '--crm-ui-kit-color-pill-background-color': '#CE3942',
        } as React.CSSProperties,
      });

      expect(
        pill.style.getPropertyValue('--crm-ui-kit-color-pill-background-color')
      ).toBe('#CE3942');
    });

    it('should leave the background to the theme without the prop', () => {
      const pill = renderColorPill();

      expect(
        pill.style.getPropertyValue('--crm-ui-kit-color-pill-background-color')
      ).toBe('');
    });
  });

  describe('title', () => {
    it('should repeat the status name', () => {
      const pill = renderColorPill();

      expect(pill).toHaveAttribute('title', STATUS);
    });

    it.each([
      ['replaced by the title of the consumer', 'Stage of the deal'],
      ['removed by an empty title', ''],
    ])('should be %s', (_, title) => {
      const pill = renderColorPill({ title });

      expect(pill).toHaveAttribute('title', title);
    });

    it('should join strings and numbers', () => {
      const pill = renderColorPill({ children: ['Leads (', 3, ')'] });

      expect(pill).toHaveAttribute('title', 'Leads (3)');
    });

    it.each([
      ['an element inside', <b key="name">{STATUS}</b>],
      ['an empty name', ''],
    ])('should be absent for %s', (_, children) => {
      const pill = renderColorPill({ children });

      expect(pill).not.toHaveAttribute('title');
    });
  });
});
