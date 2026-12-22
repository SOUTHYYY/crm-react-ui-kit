import React, { forwardRef } from 'react';
import cx from 'classnames';

import { useThemeClassName } from '@ui-kit/hooks/useThemeClassName';
import { type CrmUiKitCSSProperties } from '@ui-kit/lib/theme';

import { type ColorPillProps } from './ColorPill.props';
import { type ColorPillThemeType } from './ColorPill.themes';

import s from './ColorPill.module.css';

/**
 * Returns the text of `children`, `undefined` when it is empty or has elements.
 */
const getPlainText = (children: React.ReactNode) => {
  const nodes = React.Children.toArray(children);

  if (nodes.some((node) => typeof node === 'object')) {
    return undefined;
  }

  return nodes.join('') || undefined;
};

/**
 * Status, such as a pipeline stage, on a colored background.
 */
export const ColorPill = forwardRef<HTMLSpanElement, ColorPillProps>(
  (props, ref) => {
    const {
      theme,
      backgroundColor,
      children,
      title = getPlainText(children),
      className,
      style,
      ...rest
    } = props;

    const themeClassName = useThemeClassName<ColorPillThemeType>(theme);

    /**
     * The color goes to `style`, not to the theme: every new theme object
     * adds a `<style>` tag to the page, and colors come from the data.
     */
    const colorStyle: CrmUiKitCSSProperties | undefined = backgroundColor
      ? { '--crm-ui-kit-color-pill-background-color': backgroundColor }
      : undefined;

    return (
      <span
        ref={ref}
        title={title}
        className={cx(s.color_pill, themeClassName, className)}
        style={{ ...colorStyle, ...style }}
        {...rest}
      >
        <span className={s.label}>{children}</span>
      </span>
    );
  }
);

ColorPill.displayName = 'ColorPill';
