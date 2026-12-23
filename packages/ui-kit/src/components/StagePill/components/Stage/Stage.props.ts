import type React from 'react';

import { type ColorPillProps } from '@ui-kit/components/ColorPill';

import { type StagePillColor } from '../../StagePill.colors';

/**
 * `ref`, `className`, `style` and the rest attributes go to the root `<span>`
 * of ColorPill.
 * `title` replaces the tooltip taken from the text, an empty `title` removes it.
 */
export interface StageProps
  extends Omit<ColorPillProps, 'theme' | 'backgroundColor' | 'color'> {
  /**
   * Color of the stage from the closed set of stage colors.
   * Use `toStagePillColor` for a color from the data.
   */
  color: StagePillColor;
  /**
   * Name of the stage. It is trimmed with an ellipsis when it does not fit.
   * Text content also provides the default browser tooltip.
   */
  children?: React.ReactNode;
}
