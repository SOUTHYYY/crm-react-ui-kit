import React from 'react';

import { type ColorPillThemeType } from './ColorPill.themes';

/**
 * `ref`, `className`, `style` and the rest attributes go to the root `<span>`.
 * `title` replaces the tooltip taken from the text, an empty `title` removes it.
 */
export interface ColorPillProps extends React.ComponentPropsWithoutRef<'span'> {
  /**
   * Object with CSS properties of the theme. Sizes:
   * `ColorPillPrimaryTheme` (24 px) and `ColorPillPrimarySmallTheme` (18 px).
   */
  theme: ColorPillThemeType;
  /**
   * Status color, any CSS color, such as the stage color from the data.
   * It replaces the background of the theme, the text color stays in the theme.
   */
  backgroundColor?: string;
  /**
   * Status name. It stays on one line and is trimmed with an ellipsis when
   * it does not fit. Text content also provides the default browser tooltip.
   */
  children?: React.ReactNode;
}
