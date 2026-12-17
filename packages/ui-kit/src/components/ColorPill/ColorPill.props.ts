import React from 'react';

import { type ColorPillThemeType } from './ColorPill.themes';

/**
 * `ref`, `className`, `style` and the rest props go to the root `<span>`, not to
 * the nested one with the text.
 */
export interface ColorPillProps
  extends Omit<React.ComponentPropsWithoutRef<'span'>, 'color'> {
  /**
   * Object with CSS properties of the theme.
   */
  theme: ColorPillThemeType;
  /**
   * Pill size. The numbers come from `ColorPillPrimaryTheme`, another theme may
   * change them.
   *
   * - `s` - height 18, text 13/15
   * - `m` - height 24, text 13/15
   *
   * @default 'm'
   */
  size?: 's' | 'm';
  /**
   * Name of the status: text or inline elements such as `<b>`. It stays on one
   * line and is trimmed with an ellipsis when it does not fit. Elements with
   * their own box, such as `Text` or `Badge`, are cut without the ellipsis.
   */
  children?: React.ReactNode;
  /**
   * Color of the status, any CSS color. An empty string keeps the color of the
   * theme, an invalid value, for example a hex color without `#`, leaves the
   * pill without a background.
   *
   * The text color does not adapt to it: for a dark background pass a theme
   * with a light `--crm-ui-kit-color-pill-color`. Keep colors that come from
   * data out of `theme`: every new theme object adds a `<style>` to the page.
   */
  backgroundColor?: string;
  /**
   * Browser tooltip with the full name. Set it when `children` has elements,
   * pass an empty string to turn it off.
   *
   * @default `children` when it is plain text
   */
  title?: string;
}
