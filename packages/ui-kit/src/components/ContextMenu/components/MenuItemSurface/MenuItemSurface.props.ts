import type { ComponentPropsWithoutRef } from 'react';

export interface MenuItemSurfaceProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Whether to forward item attributes to the child element.
   */
  asChild?: boolean;
}
