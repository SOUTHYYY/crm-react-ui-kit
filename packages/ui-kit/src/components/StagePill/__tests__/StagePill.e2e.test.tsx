import React from 'react';
import { expect } from '@playwright/experimental-ct-react';

import { test } from '@crm-react-ui-kit-e2e/test';

import { Appearance } from '@ui-kit/lib/appearance';
import { Platform } from '@ui-kit/lib/platform';

import {
  StagePillButtonPlaygroundItem,
  StagePillColorsPlaygroundItem,
  StagePillEllipsisPlaygroundItem,
  StagePillPlaygroundItem,
  type StagePillPlaygroundProps,
} from './StagePill.e2e-playground';

const TEST_ID = 'stage-pill';

const LONG_PIPELINE = 'Incorporación y atención de clientes';
const LONG_STAGE = 'A aguardar a assinatura do contrato';

/**
 * Values of the design.
 */
const COLORS = {
  [Appearance.DEFAULT]: {
    background: 'rgb(255, 255, 255)',
    border: 'rgb(227, 227, 227)',
    pipeline: 'rgb(146, 152, 155)',
  },
  [Appearance.ALTERNATIVE]: {
    background: 'rgb(21, 48, 67)',
    border: 'rgb(40, 72, 96)',
    pipeline: 'rgb(127, 139, 164)',
  },
};

const STAGE_TEXT_COLOR = 'rgb(54, 59, 68)';

/**
 * Horizontal paddings of the stage; the text of the parts shares the width.
 */
const STAGE_PADDINGS = 12;

/**
 * The page of the tests has `PT Sans` itself, so another font is checked.
 */
const FONT_STYLE = {
  '--crm-ui-kit-stage-pill-pipeline-font': 'Arial',
  '--crm-ui-kit-stage-pill-pipeline-font-weight': '700',
} as React.CSSProperties;

/**
 * Test name, style of the parent and style of the pill.
 */
const narrowCases: Array<
  [string, React.CSSProperties, React.CSSProperties | undefined]
> = [
  ['block parent', { width: 240 }, undefined],
  ['flex row', { display: 'flex', width: 240 }, undefined],
  ['table cell', { display: 'table-cell', maxWidth: 240 }, undefined],
  ['parent with a scroll', { width: 240, overflowX: 'auto' }, undefined],
  ['width of the consumer', { width: 600 }, { maxWidth: 240 }],
];

/**
 * Runs in the browser.
 */
const measure = (pill: Element) => {
  const [pipeline, stage] = Array.from(pill.children);
  const stageLabel = stage.firstElementChild!;
  const root = pill.getBoundingClientRect();
  const pipelineRect = pipeline.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const parent = pill.parentElement!;

  return {
    width: root.width,
    height: root.height,
    left: pipelineRect.left - root.left,
    gap: stageRect.left - pipelineRect.right,
    right: root.right - stageRect.right,
    top: stageRect.top - root.top,
    bottom: root.bottom - stageRect.bottom,
    pipelineTop: pipelineRect.top - root.top,
    pipelineWidth: pipelineRect.width,
    stageWidth: stageRect.width,
    isPipelineTrimmed: pipeline.scrollWidth > pipeline.clientWidth,
    isStageTrimmed: stageLabel.scrollWidth > stageLabel.clientWidth,
    isInside: root.right <= parent.getBoundingClientRect().right,
    hasParentScroll:
      parent.scrollWidth > parent.clientWidth ||
      parent.scrollHeight > parent.clientHeight,
  };
};

test.skip(
  ({ platform }) => platform !== Platform.WEB,
  'StagePill has no platform-specific styles'
);

test.describe('StagePill Primary', () => {
  test('default', async ({
    mount,
    appearance,
    expectScreenshotClippedToContent,
  }) => {
    await mount(<StagePillPlaygroundItem appearance={appearance} props={{}} />);
    await expectScreenshotClippedToContent();
  });

  test('stage colors', async ({
    mount,
    appearance,
    expectScreenshotClippedToContent,
  }) => {
    await mount(
      <StagePillColorsPlaygroundItem appearance={appearance} props={{}} />
    );
    await expectScreenshotClippedToContent();
  });

  test('ellipsis', async ({
    mount,
    appearance,
    expectScreenshotClippedToContent,
  }) => {
    await mount(
      <StagePillEllipsisPlaygroundItem appearance={appearance} props={{}} />
    );
    await expectScreenshotClippedToContent();
  });
});

test.describe('StagePill Measurements', () => {
  test('colors', async ({ mount, page, appearance }) => {
    await mount(
      <StagePillPlaygroundItem
        appearance={appearance}
        props={{ color: '#ffce5a' }}
      />
    );

    const pill = page.getByTestId(TEST_ID);
    const pipeline = pill.getByText('Pipeline name');
    const stage = pill.locator('> span').nth(1);
    const expected = COLORS[appearance];

    await expect(pill).toHaveCSS('background-color', expected.background);
    await expect(pill).toHaveCSS('border-top-color', expected.border);
    await expect(pipeline).toHaveCSS('color', expected.pipeline);
    await expect(stage).toHaveCSS('background-color', 'rgb(255, 206, 90)');
    await expect(stage).toHaveCSS('color', STAGE_TEXT_COLOR);
  });

  test('geometry', async ({ mount, page, appearance }) => {
    await mount(<StagePillPlaygroundItem appearance={appearance} props={{}} />);

    const pill = page.getByTestId(TEST_ID);
    const pipeline = pill.getByText('Pipeline name');

    await expect(pill).toHaveCSS('border-top-left-radius', '4px');
    await expect(pill).toHaveCSS('border-top-width', '1px');
    await expect(pill).toHaveCSS('border-top-style', 'solid');
    await expect(pipeline).toHaveCSS('font-size', '13px');
    await expect(pipeline).toHaveCSS('line-height', '15px');
    await expect(pipeline).toHaveCSS('font-weight', '400');

    const offsets = await pill.evaluate(measure);

    expect(offsets.height).toBe(24);
    expect(offsets.left).toBeCloseTo(10, 1);
    expect(offsets.gap).toBeCloseTo(8, 1);
    expect(offsets.right).toBeCloseTo(3, 1);
    expect(offsets.top).toBeCloseTo(3, 1);
    expect(offsets.bottom).toBeCloseTo(3, 1);
    expect(offsets.pipelineTop).toBeCloseTo(4.5, 1);
    expect(offsets.isPipelineTrimmed).toBe(false);
    expect(offsets.isStageTrimmed).toBe(false);
  });

  for (const [name, parentStyle, style] of narrowCases) {
    test(`equal split in ${name}`, async ({ mount, page, appearance }) => {
      await mount(
        <StagePillPlaygroundItem
          appearance={appearance}
          parentStyle={parentStyle}
          props={{ pipeline: LONG_PIPELINE, stage: LONG_STAGE, style }}
        />
      );

      const result = await page.getByTestId(TEST_ID).evaluate(measure);

      expect(result).toMatchObject({
        width: 240,
        isPipelineTrimmed: true,
        isStageTrimmed: true,
        isInside: true,
        hasParentScroll: false,
      });
      expect(result.pipelineWidth).toBeCloseTo(103.5, 1);
      expect(result.stageWidth - STAGE_PADDINGS).toBeCloseTo(103.5, 1);
    });
  }

  test('equal split next to a sibling', async ({ mount, page, appearance }) => {
    await mount(
      <StagePillPlaygroundItem
        appearance={appearance}
        parentStyle={{ display: 'flex', width: 300 }}
        siblingWidth={60}
        props={{ pipeline: LONG_PIPELINE, stage: LONG_STAGE }}
      />
    );

    const result = await page.getByTestId(TEST_ID).evaluate(measure);

    expect(result).toMatchObject({ width: 240, hasParentScroll: false });
    expect(result.pipelineWidth).toBeCloseTo(103.5, 1);
  });

  const shortNameCases: Array<[string, StagePillPlaygroundProps, boolean]> = [
    ['pipeline', { pipeline: 'Ventas', stage: LONG_STAGE }, false],
    ['stage', { pipeline: LONG_PIPELINE, stage: 'Nuevo' }, true],
  ];

  for (const [name, props, isPipelineTrimmed] of shortNameCases) {
    test(`short ${name} stays whole`, async ({ mount, page, appearance }) => {
      await mount(
        <StagePillPlaygroundItem
          appearance={appearance}
          parentStyle={{ width: 200 }}
          props={props}
        />
      );

      const result = await page.getByTestId(TEST_ID).evaluate(measure);

      expect(result).toMatchObject({
        width: 200,
        isPipelineTrimmed,
        isStageTrimmed: !isPipelineTrimmed,
      });
      /**
       * Half of the width is 83.5 px, a short name takes only its own width.
       */
      expect(
        isPipelineTrimmed ? result.stageWidth : result.pipelineWidth
      ).toBeLessThan(60);
      expect(result.right).toBeCloseTo(3, 1);
    });
  }

  test('minimum width', async ({ mount, page, appearance }) => {
    await mount(
      <StagePillPlaygroundItem
        appearance={appearance}
        parentStyle={{ width: 60 }}
        props={{ pipeline: LONG_PIPELINE, stage: LONG_STAGE }}
      />
    );

    const result = await page.getByTestId(TEST_ID).evaluate(measure);

    expect(result).toMatchObject({ width: 60, height: 24, isInside: true });
    expect(result.right).toBeCloseTo(3, 1);
  });

  test('stretched by the consumer', async ({ mount, page, appearance }) => {
    await mount(
      <StagePillPlaygroundItem
        appearance={appearance}
        parentStyle={{ width: 400 }}
        props={{ style: { width: '100%' } }}
      />
    );

    const result = await page.getByTestId(TEST_ID).evaluate(measure);

    expect(result.width).toBe(400);
    expect(result.left).toBeCloseTo(10, 1);
    expect(result.gap).toBeCloseTo(8, 1);
    expect(result.right).toBeGreaterThan(100);
  });

  test('font of the theme', async ({ mount, page, appearance }) => {
    await mount(
      <StagePillPlaygroundItem
        appearance={appearance}
        props={{ style: FONT_STYLE }}
      />
    );

    const pipeline = page.getByTestId(TEST_ID).getByText('Pipeline name');

    await expect(pipeline).toHaveCSS('font-family', /^Arial/);
    await expect(pipeline).toHaveCSS('font-weight', '700');
  });

  test('hidden attribute', async ({ mount, page, appearance }) => {
    await mount(
      <StagePillPlaygroundItem
        appearance={appearance}
        props={{ hidden: true }}
      />
    );

    await expect(page.getByTestId(TEST_ID)).toBeHidden();
  });

  test('inside a button', async ({ mount, page, appearance }) => {
    let clicks = 0;

    await mount(
      <StagePillButtonPlaygroundItem
        appearance={appearance}
        props={{}}
        onClick={() => {
          clicks += 1;
        }}
      />
    );

    const button = page.getByRole('button', {
      name: 'Pipeline name Stage name',
      exact: true,
    });

    await button.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await button.click();

    expect(clicks).toBe(3);
  });
});
