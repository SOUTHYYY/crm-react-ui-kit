import React from 'react';
import { render, screen } from '@testing-library/react';

import { itFollowsComponentContract } from '@ui-kit/tests/unit/itFollowsComponentContract';

import {
  ColorPill,
  ColorPillSmallTheme,
  ColorPillTheme,
  type ColorPillProps,
  type ColorPillThemeType,
} from '..';

import '@testing-library/jest-dom';

const TEST_ID = 'ColorPill';

const STATUS = 'Contract discussion';

const ContractStageTheme: ColorPillThemeType = {
  ...ColorPillTheme,
  '--crm-ui-kit-color-pill-background-color': '#FFCE5A',
};

const renderColorPill = (props: Partial<ColorPillProps> = {}) => {
  render(
    <ColorPill theme={ColorPillTheme} data-testid={TEST_ID} {...props}>
      {STATUS}
    </ColorPill>
  );

  return screen.getByTestId(TEST_ID);
};

const countStyles = () => document.querySelectorAll('style').length;

describe('ColorPill', () => {
  itFollowsComponentContract({
    component: ColorPill,
    displayName: 'ColorPill',
    props: { theme: ColorPillTheme, children: STATUS },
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
  });

  it('should add one style for a theme however many pills use it', () => {
    render(<ColorPill theme={ColorPillSmallTheme}>{STATUS}</ColorPill>);

    const stylesCount = countStyles();

    render(
      <React.Fragment>
        <ColorPill theme={ColorPillSmallTheme}>{STATUS}</ColorPill>
        <ColorPill theme={ColorPillSmallTheme}>{STATUS}</ColorPill>
      </React.Fragment>
    );

    expect(countStyles()).toBe(stylesCount);

    render(<ColorPill theme={ContractStageTheme}>{STATUS}</ColorPill>);

    expect(countStyles()).toBe(stylesCount + 1);
  });
});
