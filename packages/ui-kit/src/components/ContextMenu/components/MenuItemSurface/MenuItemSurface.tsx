import React, { forwardRef, type SyntheticEvent } from 'react';
import { Slot } from '@radix-ui/react-slot';

import type { MenuItemSurfaceProps } from './MenuItemSurface.props';

/**
 * Portal events can reach the item that owns a different panel.
 */
const withinItem =
  <E extends SyntheticEvent<HTMLDivElement>>(handler?: (event: E) => void) =>
  (event: E) => {
    if (event.currentTarget.contains(event.target as Node)) {
      handler?.(event);
    }
  };

export const MenuItemSurface = forwardRef<HTMLDivElement, MenuItemSurfaceProps>(
  ({ asChild, ...props }, ref) => {
    const Element = asChild ? Slot : 'div';

    return (
      <Element
        {...props}
        ref={ref}
        onClick={withinItem(props.onClick)}
        onPointerDown={withinItem(props.onPointerDown)}
        onPointerUp={withinItem(props.onPointerUp)}
        onPointerMove={withinItem(props.onPointerMove)}
        onKeyDown={withinItem(props.onKeyDown)}
      />
    );
  }
);

MenuItemSurface.displayName = 'ContextMenu.MenuItemSurface';
