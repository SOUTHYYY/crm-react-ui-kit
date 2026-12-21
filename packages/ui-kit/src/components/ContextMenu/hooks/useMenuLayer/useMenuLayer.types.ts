import type { RefObject } from 'react';

import type { LayerCloseReason } from '@ui-kit/lib/layers/pageLayers.types';

import type { ContentProps } from '../../components/Content/Content.props';

export interface MenuLayerOptions {
  /**
   * Whether the panel is open.
   */
  isOpen: boolean;
  /**
   * Element opening this menu level.
   */
  triggerRef: RefObject<HTMLElement>;
  /**
   * Requests dismissal from the owner.
   */
  close: (reason: LayerCloseReason) => void;
  /**
   * Receives Escape before dismissal.
   */
  onEscapeKeyDown?: ContentProps['onEscapeKeyDown'];
  /**
   * Receives the original Radix outside pointer event.
   */
  onPointerDownOutside?: ContentProps['onPointerDownOutside'];
  /**
   * Restores focus after an accepted Escape when this level manages focus itself.
   */
  restoreFocus?: (trigger: HTMLElement) => void;
}
