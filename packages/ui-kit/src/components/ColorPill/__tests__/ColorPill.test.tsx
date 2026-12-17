import React from 'react';
import { render, screen } from '@testing-library/react';

import { itFollowsComponentContract } from '@ui-kit/tests/unit/itFollowsComponentContract';

import { ColorPill, ColorPillPrimaryTheme, type ColorPillProps } from '..';

import '@testing-library/jest-dom';

const STATUS = 'Presupuesto enviado y pendiente de aprobación';

const getColorPill = (props: Partial<ColorPillProps> = {}) => (
  <ColorPill theme={ColorPillPrimaryTheme} {...props}>
    {STATUS}
  </ColorPill>
);

const getBackground = (element: HTMLElement) =>
  element.style.getPropertyValue('--crm-ui-kit-color-pill-background-color');

const countStyles = () => document.querySelectorAll('style').length;

describe('ColorPill', () => {
  itFollowsComponentContract({
    component: ColorPill,
    displayName: 'ColorPill',
    props: { theme: ColorPillPrimaryTheme, children: STATUS },
  });

  it('should show the full status in the browser tooltip', () => {
    render(getColorPill());

    expect(screen.getByTitle(STATUS)).toHaveTextContent(STATUS);
  });

  it('should not pass its own props to the node', () => {
    render(getColorPill({ size: 's', backgroundColor: '#ffce5a' }));

    expect(screen.getByTitle(STATUS).getAttributeNames().sort()).toEqual([
      'class',
      'style',
      'title',
    ]);
  });

  it('should follow backgroundColor and fall back to the theme', () => {
    const { rerender } = render(getColorPill({ backgroundColor: '#ffce5a' }));
    const pill = screen.getByTitle(STATUS);

    expect(getBackground(pill)).toBe('#ffce5a');

    rerender(getColorPill({ backgroundColor: '#87f2c0' }));
    expect(getBackground(pill)).toBe('#87f2c0');

    rerender(getColorPill({ backgroundColor: '' }));
    expect(getBackground(pill)).toBe('');

    rerender(getColorPill());
    expect(getBackground(pill)).toBe('');
  });

  it('should not add styles to the page for every pill and color', () => {
    render(getColorPill());

    const stylesCount = countStyles();

    render(
      <React.Fragment>
        {getColorPill({ backgroundColor: '#ffce5a' })}
        {getColorPill({ backgroundColor: '#87f2c0' })}
        {getColorPill({ backgroundColor: '#f2f3f4', size: 's' })}
      </React.Fragment>
    );

    expect(countStyles()).toBe(stylesCount);
  });
});
