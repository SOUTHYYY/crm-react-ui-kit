import React from 'react';

import { type ColorPillThemeType } from './ColorPill.themes';

/**
 * `ref`, `className`, `style` and the rest attributes go to the root `<span>`.
 * `title` replaces the tooltip taken from the text, an empty `title` removes it.
 */
export interface ColorPillProps extends React.ComponentPropsWithoutRef<'span'> {
  /**
   * Object with CSS properties of the theme. Sizes: `ColorPillTheme` (24 px)
   * and `ColorPillSmallTheme` (18 px). A status color is set by overriding
   * `--crm-ui-kit-color-pill-background-color`.
   */
  theme: ColorPillThemeType;
  /**
   * Status name. It stays on one line. When it does not fit, it is trimmed
   * with an ellipsis and the full text is shown in the browser tooltip.
   */
  children?: React.ReactNode;
}
