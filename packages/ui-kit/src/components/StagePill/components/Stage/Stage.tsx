import React, { forwardRef } from 'react';

import {
  ColorPill,
  ColorPillPrimarySmallTheme,
} from '@ui-kit/components/ColorPill';

import { type StageProps } from './Stage.props';

type El = HTMLSpanElement;

const DISPLAY_NAME = 'StagePill.Stage';

export const Stage = forwardRef<El, StageProps>((props, ref) => {
  const { color, ...rest } = props;

  return (
    <ColorPill
      {...rest}
      ref={ref}
      theme={ColorPillPrimarySmallTheme}
      backgroundColor={color}
    />
  );
});

Stage.displayName = DISPLAY_NAME;
