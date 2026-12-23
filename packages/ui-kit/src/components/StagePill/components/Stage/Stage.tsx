import React, { forwardRef } from 'react';
import cx from 'classnames';

import {
  ColorPill,
  ColorPillPrimarySmallTheme,
} from '@ui-kit/components/ColorPill';

import { type StageProps } from './Stage.props';

import s from './StagePillStage.module.css';

type El = HTMLSpanElement;

const DISPLAY_NAME = 'StagePill.Stage';

export const Stage = forwardRef<El, StageProps>((props, ref) => {
  const { color, className, ...rest } = props;

  return (
    <ColorPill
      {...rest}
      ref={ref}
      theme={ColorPillPrimarySmallTheme}
      backgroundColor={color}
      className={cx(s.stage_pill_stage, className)}
    />
  );
});

Stage.displayName = DISPLAY_NAME;
