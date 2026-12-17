import React, { forwardRef } from 'react';
import cx from 'classnames';

import { useThemeClassName } from '@ui-kit/hooks/useThemeClassName';

import {
  Pill,
  PillPrimaryTheme,
  type PillThemeType,
} from '@ui-kit/components/Pill';

import { type ColorPillProps } from './ColorPill.props';
import { type ColorPillThemeType } from './ColorPill.themes';

import s from './ColorPill.module.css';

/** Each key of the theme is passed to the same key of `Pill`. */
type PillThemeLinks = {
  [K in keyof ColorPillThemeType as K extends `--crm-ui-kit-color-pill-${infer Name}`
    ? `--crm-ui-kit-pill-${Name}`
    : never]: `var(${K})`;
};

/**
 * Reads the `ColorPill` theme set on the same node. One constant for all
 * themes: a `Pill` theme built per instance would add a `<style>` for each.
 */
const pillTheme: PillThemeType & PillThemeLinks = {
  ...PillPrimaryTheme,
  '--crm-ui-kit-pill-font': 'var(--crm-ui-kit-color-pill-font)',
  '--crm-ui-kit-pill-font-weight': 'var(--crm-ui-kit-color-pill-font-weight)',
  '--crm-ui-kit-pill-size-s-height':
    'var(--crm-ui-kit-color-pill-size-s-height)',
  '--crm-ui-kit-pill-size-s-padding':
    'var(--crm-ui-kit-color-pill-size-s-padding)',
  '--crm-ui-kit-pill-size-s-font-size':
    'var(--crm-ui-kit-color-pill-size-s-font-size)',
  '--crm-ui-kit-pill-size-s-line-height':
    'var(--crm-ui-kit-color-pill-size-s-line-height)',
  '--crm-ui-kit-pill-size-m-height':
    'var(--crm-ui-kit-color-pill-size-m-height)',
  '--crm-ui-kit-pill-size-m-padding':
    'var(--crm-ui-kit-color-pill-size-m-padding)',
  '--crm-ui-kit-pill-size-m-font-size':
    'var(--crm-ui-kit-color-pill-size-m-font-size)',
  '--crm-ui-kit-pill-size-m-line-height':
    'var(--crm-ui-kit-color-pill-size-m-line-height)',
  '--crm-ui-kit-pill-border-width': '0',
  '--crm-ui-kit-pill-border-radius':
    'var(--crm-ui-kit-color-pill-border-radius)',
  '--crm-ui-kit-pill-color': 'var(--crm-ui-kit-color-pill-color)',
  '--crm-ui-kit-pill-background-color':
    'var(--crm-ui-kit-color-pill-background-color)',
};

/**
 * Status on a colored background.
 */
export const ColorPill = forwardRef<HTMLSpanElement, ColorPillProps>(
  (props, ref) => {
    const { theme, backgroundColor, className, style, ...rest } = props;

    const themeClassName = useThemeClassName<ColorPillThemeType>(theme);

    /** `Pill` would blend a translucent `backgroundColor` with the theme. */
    const rootStyle = {
      '--crm-ui-kit-color-pill-background-color': backgroundColor,
      ...style,
    } as React.CSSProperties;

    return (
      <Pill
        ref={ref}
        theme={pillTheme}
        className={cx(s.color_pill, themeClassName, className)}
        style={rootStyle}
        {...rest}
      />
    );
  }
);

ColorPill.displayName = 'ColorPill';
