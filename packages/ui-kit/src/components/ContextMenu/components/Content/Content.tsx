import React, {
  ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Content as RadixDropdownMenuContent } from '@radix-ui/react-dropdown-menu';
import cx from 'classnames';

import { useSpring, animated, easings } from '@react-spring/web';

import { mergeRefs } from '@ui-kit/lib/utils';

import { KeyboardKey } from '@ui-kit/lib/keyboard';

import { useMenuLayer } from '../../hooks/useMenuLayer/useMenuLayer';

import { LevelProvider } from '../../providers/LevelProvider';

import {
  useContextMenuContext,
  useContextMenuRootContext,
  useContextMenuThemeContext,
} from '../../ContextMenu.context';

import { ContextMenuMode } from '../../ContextMenu.enums';

import { useContentPositioning } from '../../hooks';

import { FocusBlocker } from '../FocusBlocker';

import type { ContentProps } from './Content.props';

import { Direction } from './Content.enums';
import { directionToSide } from './Content.utils';

import s from './Content.module.css';

type RadixContentProps = ComponentPropsWithoutRef<
  typeof RadixDropdownMenuContent
>;

type InteractOutsideEvent = Parameters<
  NonNullable<RadixContentProps['onInteractOutside']>
>[0];

const DISPLAY_NAME = 'ContextMenu.Content';

type El = HTMLDivElement;

export const Content = forwardRef<El, ContentProps>((props, ref) => {
  const {
    style,
    className,
    children,
    alignOffset,
    arrowPadding = 5,
    collisionBoundary,
    direction = Direction.DOWN_RIGHT,
    disableAutoPositioning = false,
    disableRepositioning = false,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onPointerDownOutside,
    onEscapeKeyDown,
    onCloseAutoFocus,
    onOpenAutoFocus,
    onFocusOutside,

    ...rest
  } = props;

  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  /**
   * Root level doesn't have menu aim tracking, always returns false.
   */
  const isAiming = () => false;

  const {
    triggerRef,
    contentRef,
    isOpen,
    isAnimatedOpen,
    skipAnimation,
    animationDuration,
    mode,
    isRootContentBlocked,
    shouldCloseCurrentMenuOnSelect,
    closeMenuImmediately,
    onContentEnter,
    onContentLeave,
    onChildOpen,
    itemWithFocusedInput,
    setItemWithFocusedInput,
    shouldPreventFocusRestore,
    setOnFocusOutside,
    isChildAiming,
    onChildAiming,
  } = useContextMenuContext(DISPLAY_NAME);

  const { align, offset, isPositioned } = useContentPositioning({
    direction,
    alignOffset,
    disableAutoPositioning,
    triggerRef,
    contentRef,
    collisionBoundary,
    children,
    disableRepositioning,
  });

  const { navigationContentRef } = useContextMenuRootContext(DISPLAY_NAME);

  const { themeClassName } = useContextMenuThemeContext(DISPLAY_NAME);

  /**
   * Register focus outside handler to allow preventing menu closure.
   */
  useEffect(() => {
    if (!onFocusOutside) {
      return;
    }

    setOnFocusOutside?.(onFocusOutside);

    return () => {
      setOnFocusOutside?.(undefined);
    };
  }, [onFocusOutside, setOnFocusOutside]);

  const { setSurface, handlePointerDownOutside } = useMenuLayer({
    isOpen,
    triggerRef,
    close: (reason) => closeMenuImmediately(reason === 'outside'),
    onEscapeKeyDown,
    onPointerDownOutside,
    restoreFocus:
      mode === ContextMenuMode.HOVER ? (trigger) => trigger.focus() : undefined,
  });
  const panelRef = useMemo(
    () =>
      mergeRefs<HTMLDivElement>(
        contentRef,
        navigationContentRef,
        ref,
        setSurface
      ),
    [contentRef, navigationContentRef, ref, setSurface]
  );

  const springStyles = useSpring({
    opacity:
      isPositioned && (mode === ContextMenuMode.CLICK || isAnimatedOpen)
        ? 1
        : 0,
    config:
      mode === ContextMenuMode.CLICK || skipAnimation
        ? { duration: 0 }
        : { duration: animationDuration, easing: easings.easeInOutCubic },
  });

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    onContentEnter?.(e);

    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onContentLeave?.(e);

    onMouseLeave?.(e);
  };

  /**
   * We completely cancel the behavior since we are
   * only interested in the focus in this case.
   */
  const handleInteractOutside = (e: InteractOutsideEvent) => {
    e.preventDefault();
  };

  /**
   * It is necessary to prevent standard behavior such as scrolling a document.
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      mode === ContextMenuMode.HOVER &&
      e.key !== KeyboardKey.ESCAPE &&
      e.currentTarget.contains(e.target as Node)
    ) {
      e.preventDefault();
    }

    onKeyDown?.(e);
  };

  const handleCloseAutoFocus = (e: Event) => {
    if (mode === ContextMenuMode.HOVER || shouldPreventFocusRestore?.()) {
      e.preventDefault();
    }

    onCloseAutoFocus?.(e);
  };

  const handleOpenAutoFocus = (e: Event) => {
    if (mode === ContextMenuMode.HOVER) {
      e.preventDefault();
    }

    onOpenAutoFocus?.(e);
  };

  return (
    <LevelProvider
      activeItemId={activeItemId}
      setActiveItemId={setActiveItemId}
      onChildOpen={onChildOpen}
      shouldCloseCurrentMenuOnSelect={shouldCloseCurrentMenuOnSelect}
      closeMenuImmediately={closeMenuImmediately}
      shouldCloseRootMenuOnSelect={false}
      isAnimatedOpen={isAnimatedOpen}
      itemWithFocusedInput={itemWithFocusedInput}
      setItemWithFocusedInput={setItemWithFocusedInput}
      isAiming={isAiming}
      isChildAiming={isChildAiming}
      onChildAiming={onChildAiming}
      level={1}
    >
      {isOpen && (
        <animated.div
          style={{
            zIndex: Number.MAX_SAFE_INTEGER - 10,
            position: 'fixed',
            ...springStyles,
          }}
        >
          <RadixDropdownMenuContent
            ref={panelRef}
            className={cx(s.content, themeClassName, className)}
            style={{
              ...(style || {}),
              pointerEvents:
                disableAutoPositioning || isPositioned ? 'auto' : 'none',
            }}
            collisionBoundary={collisionBoundary}
            side={directionToSide[direction]}
            align={align}
            arrowPadding={arrowPadding}
            alignOffset={offset}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onInteractOutside={handleInteractOutside}
            onPointerDownOutside={handlePointerDownOutside}
            onKeyDown={handleKeyDown}
            onCloseAutoFocus={handleCloseAutoFocus}
            /**
             * Radix ContextMenu supports `onOpenAutoFocus`, but the prop is missing
             * in its TypeScript defs. The event works at runtime (passed through
             * FocusScope), but TS doesn't recognize it. Using @ts-expect-error is
             * intentional until Radix exposes proper types.
             */
            // @ts-expect-error - Property 'onOpenAutoFocus' does not exist on type
            onOpenAutoFocus={handleOpenAutoFocus}
            data-menu-level={1}
            {...rest}
            data-crm-menu-layer=""
          >
            {children}

            {isRootContentBlocked && <FocusBlocker />}
          </RadixDropdownMenuContent>
        </animated.div>
      )}
    </LevelProvider>
  );
});

Content.displayName = DISPLAY_NAME;
