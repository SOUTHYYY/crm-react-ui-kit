import type React from 'react';

import { type StagePillThemeType } from './StagePill.themes';

export interface StagePillProps extends React.ComponentPropsWithoutRef<'span'> {
  /**
   * Object with CSS properties of the theme.
   */
  theme: StagePillThemeType;
  /**
   * `StagePill.Pipeline` followed by `StagePill.Stage`.
   */
  children?: React.ReactNode;
}
