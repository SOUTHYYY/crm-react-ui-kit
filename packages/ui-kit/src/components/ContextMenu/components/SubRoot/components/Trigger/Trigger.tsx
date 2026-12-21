import React, { forwardRef } from 'react';
import { Trigger as RadixDropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';

import cx from 'classnames';

import { useMenuTriggerRef } from '@ui-kit/components/ContextMenu/hooks/useMenuLayer/useMenuLayer';

import { useContextMenuContext } from '../../../../ContextMenu.context';

import { ContextMenuMode } from '../../../../ContextMenu.enums';

import { useContextMenuItemFocus } from '../../../../hooks';

import type { TriggerProps } from './Trigger.props';

import s from './Trigger.module.css';

const DISPLAY_NAME = 'ContextMenu.SubRoot.Trigger';

type El = HTMLButtonElement;

export const Trigger = forwardRef<El, TriggerProps>((props, ref) => {
  const {
    className,
    children,
    onFocus,
    onBlur,
    onMouseEnter,
    onMouseLeave,
    onClick,
    onPointerDown,
    onPointerUp,
    onPointerMove,

    ...rest
  } = props;

  const {
    isOpen,
    triggerRef,
    contentRef,
    mode,
    setIsSubMenuOpen,
    triggerId,
    onContentEnter,
    onContentLeave,
  } = useContextMenuContext(DISPLAY_NAME);

  const {
    dataHighlighted,
    onFocus: handleItemFocus,
    onMouseEnter: handleItemMouseEnter,
    onBlur: handleItemBlur,
    onMouseLeave: handleItemMouseLeave,
    onPointerMove: handleItemPointerMove,
  } = useContextMenuItemFocus<HTMLButtonElement>({
    displayName: DISPLAY_NAME,
    id: triggerId || '',
    isDisabled: false,
    onMouseEnter: (e) => {
      onContentEnter(e);
      onMouseEnter?.(e);
    },
    onMouseLeave: (e) => {
      onContentLeave(e);
      onMouseLeave?.(e);
    },
    onFocus: (e) => {
      onFocus?.(e);
    },
    onBlur: (e) => {
      onBlur?.(e);
    },
    onPointerMove: (e) => {
      onContentEnter(e);
      onPointerMove?.(e);
    },
  });

  /**
   * Handles pointer down on SubRoot trigger.
   * Prevents default behavior to emulate onClick behavior where state changes
   * on pointer up rather than pointer down.
   * stopPropagation prevents bubbling to parent menu items,
   * since SubRoot trigger is nested inside a parent menu item.
   */
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    onPointerDown?.(e);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);

    if (!event.defaultPrevented && mode === ContextMenuMode.CLICK) {
      setIsSubMenuOpen?.(!isOpen);
    }
  };

  const buttonRef = useMenuTriggerRef(triggerRef, contentRef, ref);

  return (
    <RadixDropdownMenuTrigger
      ref={buttonRef}
      className={cx(s.trigger, { [s.open]: isOpen }, className)}
      data-highlighted={dataHighlighted || isOpen ? '' : undefined}
      onPointerDown={handlePointerDown}
      onPointerUp={onPointerUp}
      onClick={handleClick}
      onFocus={handleItemFocus}
      onMouseEnter={handleItemMouseEnter}
      onBlur={handleItemBlur}
      onMouseLeave={handleItemMouseLeave}
      onPointerMove={handleItemPointerMove}
      data-submenu-trigger
      {...rest}
    >
      {children}
    </RadixDropdownMenuTrigger>
  );
});

Trigger.displayName = DISPLAY_NAME;
