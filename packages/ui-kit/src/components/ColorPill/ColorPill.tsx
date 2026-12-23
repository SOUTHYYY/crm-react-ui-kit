import React, { forwardRef, useRef } from 'react';
import cx from 'classnames';

import { useThemeClassName } from '@ui-kit/hooks/useThemeClassName';
import { mergeRefs } from '@ui-kit/lib/utils';

import { useIsDarkBackground } from './hooks/useIsDarkBackground';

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
export const ColorPill = forwardRef<HTMLElement, ColorPillProps>(
  (props, ref) => {
    const {
      as: Tag = 'span',
      theme,
      backgroundColor,
      children,
      title = getPlainText(children),
      className,
      style,
      ...rest
    } = props;

    const rootRef = useRef<HTMLElement>(null);
    const themeClassName = useThemeClassName<ColorPillThemeType>(theme);
    const isDark = useIsDarkBackground(rootRef, backgroundColor, {
      tag: Tag,
      className,
      style,
    });

    return (
      <Tag
        ref={mergeRefs(rootRef, ref) as React.Ref<never>}
        type={Tag === 'button' ? 'button' : undefined}
        title={title}
        className={cx(s.color_pill, themeClassName, className, {
          [s.light]: isDark,
        })}
        style={{ backgroundColor: backgroundColor || undefined, ...style }}
        {...rest}
      >
        <span className={s.label}>{children}</span>
      </Tag>
    );
  }
);

ColorPill.displayName = 'ColorPill';
