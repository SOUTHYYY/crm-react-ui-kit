import React from 'react';
import { expect } from '@playwright/experimental-ct-react';

import { test } from '@crm-react-ui-kit-e2e/test';

import { multiCartesian, prettyProps } from '@ui-kit/tests/e2e/utils';
import { Platform } from '@ui-kit/lib/platform';

import { type ColorPillProps } from '..';

import {
  ColorPillCustomThemePlaygroundItem,
  ColorPillEmptyPlaygroundItem,
  ColorPillOverflowPlaygroundItem,
  ColorPillPlaygroundItem,
  ColorPillStatusesPlaygroundItem,
  ColorPillStretchedPlaygroundItem,
} from './ColorPill.e2e-playground';

type ColorPillTestProps = Partial<ColorPillProps>;

const THEME_BACKGROUND = 'rgb(152, 203, 255)';
const TEXT_COLOR = 'rgb(54, 59, 68)';

const TRANSLUCENT_BACKGROUND = 'rgba(206, 57, 66, 0.3)';

const HEIGHTS = { s: 18, m: 24 };

const TEXT_OFFSET = 6;

/** The line takes almost the whole pill, so it does not cut tall marks. */
const LINE_OFFSET = 0.5;

/** The page of the tests has `PT Sans` itself, so another font is checked. */
const FONT_STYLE = {
  '--crm-ui-kit-color-pill-font': 'Arial',
  '--crm-ui-kit-color-pill-font-weight': '700',
} as React.CSSProperties;

const HEIGHT_STYLE = {
  '--crm-ui-kit-color-pill-size-m-height': '20px',
} as React.CSSProperties;

const sizeCombinations = multiCartesian<ColorPillTestProps>([
  { size: ['s', 'm'] },
]);

const emptyCombinations = multiCartesian<ColorPillTestProps>([{}]);

const backgroundCases: Array<[ColorPillTestProps, string]> = [
  [{}, THEME_BACKGROUND],
  [{ backgroundColor: '' }, THEME_BACKGROUND],
  [{ backgroundColor: '#ffce5a' }, 'rgb(255, 206, 90)'],
  [{ backgroundColor: TRANSLUCENT_BACKGROUND }, TRANSLUCENT_BACKGROUND],
];

/** Runs in the browser. */
const getGeometry = (pill: Element) => {
  const root = pill.getBoundingClientRect();
  const text = pill.firstElementChild!.getBoundingClientRect();

  return {
    height: root.height,
    left: text.left - root.left,
    right: root.right - text.right,
    top: text.top - root.top,
    bottom: root.bottom - text.bottom,
  };
};

/** Runs in the browser. */
const getOverflow = (pills: Element[]) =>
  pills.map((pill) => {
    const label = pill.firstElementChild!;
    const { right } = pill.getBoundingClientRect();

    return {
      isTrimmed: label.scrollWidth > label.clientWidth,
      isInside: right <= pill.parentElement!.getBoundingClientRect().right,
    };
  });

test.skip(
  ({ platform }) => platform !== Platform.WEB,
  'ColorPill has no platform-specific styles'
);

for (const props of sizeCombinations) {
  test.describe('ColorPill', () => {
    test(
      prettyProps(props),
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillPlaygroundItem appearance={appearance} props={props} />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });

  test.describe('ColorPill Statuses', () => {
    test(
      prettyProps(props),
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillStatusesPlaygroundItem
            appearance={appearance}
            props={props}
          />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });

  test.describe('ColorPill Overflow', () => {
    test(
      prettyProps(props),
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillOverflowPlaygroundItem
            appearance={appearance}
            props={props}
          />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });
}

for (const props of emptyCombinations) {
  test.describe('ColorPill Empty', () => {
    test(
      prettyProps(props),
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillEmptyPlaygroundItem appearance={appearance} props={props} />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });

  test.describe('ColorPill Stretched', () => {
    test(
      prettyProps(props),
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillStretchedPlaygroundItem
            appearance={appearance}
            props={props}
          />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });

  test.describe('ColorPill Custom Theme', () => {
    test(
      prettyProps(props),
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillCustomThemePlaygroundItem
            appearance={appearance}
            props={props}
          />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });
}

test.describe('ColorPill Measurements', () => {
  for (const size of ['s', 'm'] as const) {
    test(`size ${size}`, async ({ mount, page, appearance }) => {
      await mount(
        <ColorPillPlaygroundItem appearance={appearance} props={{ size }} />
      );

      const pill = page.getByTitle('ColorPill');
      const label = pill.locator('span');

      await expect(pill).toHaveCSS('border-top-width', '0px');
      await expect(pill).toHaveCSS('border-top-left-radius', '4px');
      await expect(pill).toHaveCSS('opacity', '1');

      await expect(label).toHaveCSS('color', TEXT_COLOR);
      await expect(label).toHaveCSS('font-size', '13px');

      const geometry = await pill.evaluate(getGeometry);

      expect(geometry.height).toBe(HEIGHTS[size]);
      expect(geometry.left).toBeCloseTo(TEXT_OFFSET, 1);
      expect(geometry.right).toBeCloseTo(TEXT_OFFSET, 1);
      expect(geometry.top).toBeCloseTo(LINE_OFFSET, 1);
      expect(geometry.bottom).toBeCloseTo(LINE_OFFSET, 1);
    });
  }

  for (const [props, color] of backgroundCases) {
    test(`background ${prettyProps(props)}`, async ({
      mount,
      page,
      appearance,
    }) => {
      await mount(
        <ColorPillPlaygroundItem appearance={appearance} props={props} />
      );

      const pill = page.getByTitle('ColorPill');

      await expect(pill).toHaveCSS('background-color', color);
      await expect(pill.locator('span')).toHaveCSS('color', TEXT_COLOR);
    });
  }

  test('font of the theme', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillPlaygroundItem
        appearance={appearance}
        props={{ style: FONT_STYLE }}
      />
    );

    const label = page.getByTitle('ColorPill').locator('span');

    await expect(label).toHaveCSS('font-family', /^Arial/);
    await expect(label).toHaveCSS('font-weight', '700');
  });

  test('height of the theme', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillPlaygroundItem
        appearance={appearance}
        props={{ style: HEIGHT_STYLE }}
      />
    );

    const geometry = await page.getByTitle('ColorPill').evaluate(getGeometry);

    expect(geometry.height).toBe(20);
    expect(geometry.top).toBeCloseTo(LINE_OFFSET, 1);
    expect(geometry.bottom).toBeCloseTo(LINE_OFFSET, 1);
  });

  test('custom theme', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillCustomThemePlaygroundItem appearance={appearance} props={{}} />
    );

    const pill = page.getByTitle('ColorPill');

    await expect(pill).toHaveCSS('background-color', 'rgb(206, 57, 66)');
    await expect(pill.locator('span')).toHaveCSS('color', 'rgb(255, 255, 255)');
  });

  test('stretched', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillStretchedPlaygroundItem appearance={appearance} props={{}} />
    );

    const { left, right } = await page
      .getByTitle('ColorPill')
      .evaluate(getGeometry);

    expect(left).toBeGreaterThan(TEXT_OFFSET);
    expect(left).toBeCloseTo(right, 1);
  });

  test('overflow', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillOverflowPlaygroundItem appearance={appearance} props={{}} />
    );

    const pills = page.locator('[title]');

    await expect(pills).toHaveCount(2);

    expect(await pills.evaluateAll(getOverflow)).toEqual(
      Array(2).fill({ isTrimmed: true, isInside: true })
    );
  });
});
