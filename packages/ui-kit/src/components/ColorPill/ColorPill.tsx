import React, { forwardRef } from 'react';
import cx from 'classnames';

import { useThemeClassName } from '@ui-kit/hooks/useThemeClassName';

import { Pill, type PillThemeType } from '@ui-kit/components/Pill';

import { type ColorPillProps } from './ColorPill.props';
import { type ColorPillThemeType } from './ColorPill.themes';

import s from './ColorPill.module.css';

/**
 * Each key of the `ColorPill` theme feeds the `Pill` key with the same name.
 */
type PillThemeLinks = {
  [K in keyof ColorPillThemeType as K extends `--crm-ui-kit-color-pill-${infer Name}`
    ? `--crm-ui-kit-pill-${Name}`
    : never]: `var(${K})`;
};

/**
 * One constant for all `ColorPill` themes: a `Pill` theme built per instance
 * would add a `<style>` for each. It reads the `ColorPill` theme from the node
 * where `Pill` puts `className`: if `Pill` moved `className` off its root, the
 * `var()` links would find nothing. A status has no border and no overlay.
 */
const pillTheme: PillThemeType & PillThemeLinks = {
  '--crm-ui-kit-pill-color': 'var(--crm-ui-kit-color-pill-color)',
  '--crm-ui-kit-pill-background-color':
    'var(--crm-ui-kit-color-pill-background-color)',
  '--crm-ui-kit-pill-overlay-color': 'transparent',
  '--crm-ui-kit-pill-border-color': 'transparent',
  '--crm-ui-kit-pill-focused-border-color': 'transparent',
  '--crm-ui-kit-pill-invalid-border-color': 'transparent',
  '--crm-ui-kit-pill-height': 'var(--crm-ui-kit-color-pill-height)',
  '--crm-ui-kit-pill-padding': 'var(--crm-ui-kit-color-pill-padding)',
  '--crm-ui-kit-pill-font': 'var(--crm-ui-kit-color-pill-font)',
  '--crm-ui-kit-pill-font-size': 'var(--crm-ui-kit-color-pill-font-size)',
  '--crm-ui-kit-pill-line-height': 'var(--crm-ui-kit-color-pill-line-height)',
  '--crm-ui-kit-pill-font-weight': 'var(--crm-ui-kit-color-pill-font-weight)',
  '--crm-ui-kit-pill-border-width': '0',
  '--crm-ui-kit-pill-border-radius':
    'var(--crm-ui-kit-color-pill-border-radius)',
  '--crm-ui-kit-pill-disabled-opacity': '1',
};

/**
 * Status, such as a pipeline stage, on a colored background.
 */
export const ColorPill = forwardRef<HTMLSpanElement, ColorPillProps>(
  (props, ref) => {
    const { theme, className, ...rest } = props;

    const themeClassName = useThemeClassName<ColorPillThemeType>(theme);

    return (
      <Pill
        ref={ref}
        theme={pillTheme}
        className={cx(s.color_pill, themeClassName, className)}
        {...rest}
      />
    );
  }
);

ColorPill.displayName = 'ColorPill';
