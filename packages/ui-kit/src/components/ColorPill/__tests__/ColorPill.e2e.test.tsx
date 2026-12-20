import React from 'react';
import { expect } from '@playwright/experimental-ct-react';

import { test } from '@crm-react-ui-kit-e2e/test';

import { Platform } from '@ui-kit/lib/platform';

import {
  ColorPillSmallTheme,
  ColorPillTheme,
  type ColorPillProps,
  type ColorPillThemeType,
} from '..';

import {
  ColorPillEllipsisPlaygroundItem,
  ColorPillPlaygroundItem,
  ColorPillStageColorsPlaygroundItem,
  ColorPillStretchedPlaygroundItem,
} from './ColorPill.e2e-playground';

type ColorPillTestProps = Partial<ColorPillProps>;

const TEST_ID = 'color-pill';

type ThemeName = 'ColorPillTheme' | 'ColorPillSmallTheme';

const THEMES: Array<[ThemeName, ColorPillThemeType]> = [
  ['ColorPillTheme', ColorPillTheme],
  ['ColorPillSmallTheme', ColorPillSmallTheme],
];

const ContractStageTheme: ColorPillThemeType = {
  ...ColorPillTheme,
  '--crm-ui-kit-color-pill-background-color': '#FFCE5A',
};

const RejectedStatusTheme: ColorPillThemeType = {
  ...ColorPillTheme,
  '--crm-ui-kit-color-pill-color': '#FFFFFF',
  '--crm-ui-kit-color-pill-background-color': '#CE3942',
};

/**
 * Values of the design; they are the same in both appearances.
 */
const HEIGHTS: Record<ThemeName, number> = {
  ColorPillTheme: 24,
  ColorPillSmallTheme: 18,
};

const LINE_HEIGHT = 15;
const TEXT_OFFSET = 6;
const THEME_BACKGROUND = 'rgb(152, 203, 255)';
const TEXT_COLOR = 'rgb(54, 59, 68)';
const NO_OVERLAY = 'linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))';

/**
 * Has marks above and below the line.
 */
const TALL_TEXT = 'ที่นี่ปู่ผู้ใหญ่';

/**
 * The page of the tests has `PT Sans` itself, so another font is checked.
 */
const FONT_STYLE = {
  '--crm-ui-kit-color-pill-font': 'Arial',
  '--crm-ui-kit-color-pill-font-weight': '700',
} as React.CSSProperties;

const stateCases: Array<[string, ColorPillTestProps]> = [
  ['default', {}],
  ['empty', { children: '' }],
];

/**
 * Runs in the browser.
 */
const measureGeometry = (pill: Element) => {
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

/**
 * Runs in the browser.
 */
const measureOverflow = (pills: Element[]) =>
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

for (const [themeName, theme] of THEMES) {
  for (const [name, props] of stateCases) {
    test.describe(
      themeName === 'ColorPillTheme' ? 'ColorPill' : 'ColorPill Small',
      () => {
        test(
          name,
          async ({ mount, appearance, expectScreenshotClippedToContent }) => {
            await mount(
              <ColorPillPlaygroundItem
                appearance={appearance}
                props={props}
                theme={theme}
              />
            );
            await expectScreenshotClippedToContent();
          }
        );
      }
    );
  }

  test.describe('ColorPill Stage Colors', () => {
    test(
      themeName,
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillStageColorsPlaygroundItem
            appearance={appearance}
            props={{}}
            themeName={themeName}
          />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });

  test.describe('ColorPill Ellipsis', () => {
    test(
      themeName,
      async ({ mount, appearance, expectScreenshotClippedToContent }) => {
        await mount(
          <ColorPillEllipsisPlaygroundItem
            appearance={appearance}
            props={{}}
            theme={theme}
          />
        );
        await expectScreenshotClippedToContent();
      }
    );
  });
}

test.describe('ColorPill Stretched', () => {
  test('ColorPillTheme', async ({
    mount,
    appearance,
    expectScreenshotClippedToContent,
  }) => {
    await mount(
      <ColorPillStretchedPlaygroundItem
        appearance={appearance}
        props={{}}
        theme={ColorPillTheme}
      />
    );
    await expectScreenshotClippedToContent();
  });
});

test.describe('ColorPill Measurements', () => {
  for (const [themeName, theme] of THEMES) {
    test(`colors ${themeName}`, async ({ mount, page, appearance }) => {
      await mount(
        <ColorPillPlaygroundItem
          appearance={appearance}
          props={{}}
          theme={theme}
        />
      );

      const pill = page.getByTestId(TEST_ID);

      await expect(pill).toHaveCSS('background-color', THEME_BACKGROUND);
      await expect(pill).toHaveCSS('background-image', NO_OVERLAY);
      await expect(pill).toHaveCSS('opacity', '1');
      await expect(pill.locator('span')).toHaveCSS('color', TEXT_COLOR);
    });

    test(`geometry ${themeName}`, async ({ mount, page, appearance }) => {
      await mount(
        <ColorPillPlaygroundItem
          appearance={appearance}
          props={{}}
          theme={theme}
        />
      );

      const pill = page.getByTestId(TEST_ID);
      const label = pill.locator('span');
      const height = HEIGHTS[themeName];
      const lineOffset = (height - LINE_HEIGHT) / 2;

      await expect(pill).toHaveCSS('border-top-width', '0px');
      await expect(pill).toHaveCSS('border-top-left-radius', '4px');
      await expect(pill).toHaveCSS('padding-top', '0px');
      await expect(pill).toHaveCSS('padding-left', `${TEXT_OFFSET}px`);
      await expect(label).toHaveCSS('font-size', '13px');
      await expect(label).toHaveCSS('line-height', `${LINE_HEIGHT}px`);
      await expect(label).toHaveCSS('font-weight', '400');

      const offsets = await pill.evaluate(measureGeometry);

      expect(offsets.height).toBe(height);
      expect(offsets.left).toBeCloseTo(TEXT_OFFSET, 1);
      expect(offsets.right).toBeCloseTo(TEXT_OFFSET, 1);
      expect(offsets.top).toBeCloseTo(lineOffset, 1);
      expect(offsets.bottom).toBeCloseTo(lineOffset, 1);
    });

    test(`parent with a scroll ${themeName}`, async ({
      mount,
      page,
      appearance,
    }) => {
      await mount(
        <ColorPillPlaygroundItem
          appearance={appearance}
          props={{ children: TALL_TEXT }}
          theme={theme}
        />
      );

      const heights = await page.getByTestId(TEST_ID).evaluate((pill) => {
        const parent = pill.parentElement!;

        parent.style.cssText = 'display: flex; overflow-x: auto';

        return { client: parent.clientHeight, scroll: parent.scrollHeight };
      });

      expect(heights.scroll).toBe(heights.client);
    });
  }

  test('status color', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillPlaygroundItem
        appearance={appearance}
        props={{}}
        theme={ContractStageTheme}
      />
    );

    const pill = page.getByTestId(TEST_ID);

    await expect(pill).toHaveCSS('background-color', 'rgb(255, 206, 90)');
    await expect(pill.locator('span')).toHaveCSS('color', TEXT_COLOR);
  });

  test('text color of the theme', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillPlaygroundItem
        appearance={appearance}
        props={{}}
        theme={RejectedStatusTheme}
      />
    );

    const pill = page.getByTestId(TEST_ID);

    await expect(pill).toHaveCSS('background-color', 'rgb(206, 57, 66)');
    await expect(pill.locator('span')).toHaveCSS('color', 'rgb(255, 255, 255)');
  });

  test('font of the theme', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillPlaygroundItem
        appearance={appearance}
        props={{ style: FONT_STYLE }}
        theme={ColorPillTheme}
      />
    );

    const label = page.getByTestId(TEST_ID).locator('span');

    await expect(label).toHaveCSS('font-family', /^Arial/);
    await expect(label).toHaveCSS('font-weight', '700');
  });

  test('stretched', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillStretchedPlaygroundItem
        appearance={appearance}
        props={{}}
        theme={ColorPillTheme}
      />
    );

    const { left, right } = await page
      .getByTestId(TEST_ID)
      .evaluate(measureGeometry);

    expect(left).toBeGreaterThan(TEXT_OFFSET);
    expect(left).toBeCloseTo(right, 1);
  });

  test('ellipsis', async ({ mount, page, appearance }) => {
    await mount(
      <ColorPillEllipsisPlaygroundItem
        appearance={appearance}
        props={{}}
        theme={ColorPillTheme}
      />
    );

    const pills = page.getByTestId(TEST_ID);

    await expect(pills).toHaveCount(4);

    expect(await pills.evaluateAll(measureOverflow)).toEqual(
      Array(4).fill({ isTrimmed: true, isInside: true })
    );
  });
});
