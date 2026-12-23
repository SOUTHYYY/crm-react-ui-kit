import React from 'react';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Appearance, APPEARANCE_ATTRIBUTE_NAME } from '@ui-kit/lib/appearance';

import { itFollowsComponentContract } from '@ui-kit/tests/unit/itFollowsComponentContract';

import { ColorPill, ColorPillPrimaryTheme, type ColorPillProps } from '..';

import '@testing-library/jest-dom';

const TEST_ID = 'ColorPill';

const STATUS = 'Contract discussion';

type ColorPillTestProps = Partial<
  Omit<Extract<ColorPillProps, { as?: 'span' }>, 'as'>
> & {
  'as'?: 'span' | 'button';
  'type'?: 'button' | 'submit';
  'data-testid'?: string;
};

const renderColorPill = ({
  children = STATUS,
  backgroundColor = '#98CBFF',
  'data-testid': testId = TEST_ID,
  ...props
}: ColorPillTestProps = {}) => {
  render(
    <ColorPill
      {...(props as ColorPillProps)}
      theme={ColorPillPrimaryTheme}
      backgroundColor={backgroundColor}
      data-testid={testId}
    >
      {children}
    </ColorPill>
  );

  return screen.getByTestId(testId);
};

describe('ColorPill', () => {
  itFollowsComponentContract({
    component: ColorPill,
    displayName: 'ColorPill',
    props: {
      theme: ColorPillPrimaryTheme,
      backgroundColor: '#98CBFF',
      children: STATUS,
    },
  });

  describe('backgroundColor', () => {
    it('should set the background of the root', () => {
      const pill = renderColorPill({ backgroundColor: '#FFCE5A' });

      expect(pill.style.backgroundColor).toBe('rgb(255, 206, 90)');
    });

    it('should keep the style of the consumer', () => {
      const pill = renderColorPill({
        backgroundColor: '#FFCE5A',
        style: { width: '100%' },
      });

      expect(pill).toHaveStyle({ width: '100%' });
      expect(pill.style.backgroundColor).toBe('rgb(255, 206, 90)');
    });

    it('should give way to the background in the style', () => {
      const pill = renderColorPill({
        backgroundColor: '#FFCE5A',
        style: { backgroundColor: '#CE3942' },
      });

      expect(pill.style.backgroundColor).toBe('rgb(206, 57, 66)');
    });

    it('should leave the pill without a background for an empty string', () => {
      const pill = renderColorPill({ backgroundColor: '' });

      expect(pill.style.backgroundColor).toBe('');
    });
  });

  describe('text color', () => {
    afterEach(() => {
      /**
       * Unmounts first: a mounted pill would answer the removed attribute
       * outside of `act`.
       */
      cleanup();
      jest.restoreAllMocks();
      document.documentElement.removeAttribute(APPEARANCE_ATTRIBUTE_NAME);
    });

    /**
     * Gives every element the computed background, as a browser does for
     * `var()` and `color-mix()`.
     */
    const mockComputedBackground = (backgroundColor: string) => {
      jest
        .spyOn(window, 'getComputedStyle')
        .mockReturnValue({ backgroundColor } as CSSStyleDeclaration);
    };

    it.each([
      ['#CE3942'],
      ['#C34'],
      ['#CE3942FF'],
      ['rgb(15, 34, 49)'],
      ['rgb(15 34 49 / 100%)'],
    ])('should be light on the dark %s', (backgroundColor) => {
      const pill = renderColorPill({ backgroundColor });

      expect(pill).toHaveClass('light');
    });

    it.each([
      ['a light color', '#FFCE5A'],
      ['a semi-transparent dark color', 'rgba(0, 0, 0, 0.5)'],
      ['a dark hex with alpha', '#00000080'],
      ['an empty string', ''],
    ])('should be dark on %s', (_, backgroundColor) => {
      const pill = renderColorPill({ backgroundColor });

      expect(pill).not.toHaveClass('light');
    });

    it('should read a variable from the computed style', () => {
      mockComputedBackground('color(srgb 0.247 0.333 0.4)');

      const pill = renderColorPill({ backgroundColor: 'var(--status)' });

      expect(pill).toHaveClass('light');
    });

    it.each([
      ['a missing variable', 'rgba(0, 0, 0, 0)'],
      ['an unknown form', 'oklch(0.2 0.05 250)'],
    ])('should be dark for %s', (_, computed) => {
      mockComputedBackground(computed);

      const pill = renderColorPill({ backgroundColor: 'var(--status)' });

      expect(pill).not.toHaveClass('light');
    });

    it('should not read the computed style of a hex color', () => {
      const spy = jest.spyOn(window, 'getComputedStyle');

      renderColorPill({ backgroundColor: '#CE3942' });
      expect(spy).not.toHaveBeenCalled();

      renderColorPill({
        'backgroundColor': 'var(--status)',
        'data-testid': 'second',
      });
      expect(spy).toHaveBeenCalled();
    });

    it('should follow a switch of the appearance', async () => {
      mockComputedBackground('rgb(255, 255, 255)');

      const pill = renderColorPill({ backgroundColor: 'var(--status)' });

      expect(pill).not.toHaveClass('light');

      mockComputedBackground('rgb(15, 34, 49)');

      /**
       * The observer calls back in a microtask: `act` waits for it.
       */
      await act(async () => {
        document.documentElement.setAttribute(
          APPEARANCE_ATTRIBUTE_NAME,
          Appearance.ALTERNATIVE
        );
      });

      expect(pill).toHaveClass('light');
    });

    it('should not watch the appearance for a hex color', () => {
      const observe = jest.spyOn(MutationObserver.prototype, 'observe');

      renderColorPill({ backgroundColor: '#CE3942' });
      expect(observe).not.toHaveBeenCalled();

      renderColorPill({
        'backgroundColor': 'var(--status)',
        'data-testid': 'second',
      });
      expect(observe).toHaveBeenCalledTimes(1);
    });

    it('should share one observer of the appearance', () => {
      const observe = jest.spyOn(MutationObserver.prototype, 'observe');

      renderColorPill({ backgroundColor: 'var(--first)' });
      renderColorPill({
        'backgroundColor': 'var(--second)',
        'data-testid': 'x',
      });

      expect(observe).toHaveBeenCalledTimes(1);
    });
  });

  describe('as', () => {
    it('should render a span by default', () => {
      const pill = renderColorPill();

      expect(pill.tagName).toBe('SPAN');
    });

    it('should render a button of the type button', () => {
      const pill = renderColorPill({ as: 'button' });

      expect(pill).toBe(screen.getByRole('button', { name: STATUS }));
      expect(pill).toHaveAttribute('type', 'button');
    });

    it('should keep the type of the consumer', () => {
      const pill = renderColorPill({ as: 'button', type: 'submit' });

      expect(pill).toHaveAttribute('type', 'submit');
    });

    it('should call the click handler of the consumer', async () => {
      const onClick = jest.fn();
      const pill = renderColorPill({ as: 'button', onClick });

      await userEvent.click(pill);

      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should pass the button to the ref', () => {
      const ref = React.createRef<HTMLElement>();

      render(
        <ColorPill
          ref={ref}
          as="button"
          theme={ColorPillPrimaryTheme}
          backgroundColor="#FFCE5A"
        >
          {STATUS}
        </ColorPill>
      );

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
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
