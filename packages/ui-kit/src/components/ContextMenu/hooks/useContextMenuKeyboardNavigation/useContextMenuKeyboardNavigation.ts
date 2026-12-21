import { useEffect, useRef } from 'react';

import {
  getChildPageLayers,
  getPageLayers,
} from '@ui-kit/lib/layers/pageLayers';

import { KeyboardKey } from '@ui-kit/lib/keyboard';

import { focusFirstFocusableItem } from '../../utils';

import {
  UseContextMenuKeyboardNavigationOptions,
  UseContextMenuKeyboardNavigationResult,
} from './useContextMenuKeyboardNavigation.types';

/**
 * Finds the deepest open menu container and focuses its first item.
 * Falls back to root menu if no submenus are found.
 * If there's a highlighted item, focuses it and simulates key press.
 */
const focusDeepestMenuNecessaryItem = (
  rootContentElement: HTMLElement,
  key: string
): void => {
  const children = getChildPageLayers(rootContentElement);
  const targetMenuContent =
    children[children.length - 1]?.surface ?? rootContentElement;

  /**
   * Check if there's a highlighted item in the target menu
   */
  const highlightedItem = targetMenuContent.querySelector<HTMLElement>(
    '[data-item][data-highlighted]'
  );

  if (highlightedItem) {
    /**
     * Focus the highlighted item
     */
    highlightedItem.focus();

    /**
     * Simulate key press after focus
     */
    requestAnimationFrame(() => {
      const syntheticEvent = new KeyboardEvent('keydown', {
        key,
        bubbles: true,
        cancelable: true,
        code: key,
      });

      highlightedItem.dispatchEvent(syntheticEvent);
    });
  } else {
    /**
     * No highlighted item, focus first item
     */
    focusFirstFocusableItem(targetMenuContent);
  }
};

/**
 * Checks if the currently focused element is inside the menu content
 * or any of its child menus.
 */
const isFocusInsideMenu = (
  contentElement: HTMLElement,
  activeElement: Element | null
): boolean => {
  if (!activeElement) {
    return false;
  }

  /**
   * Check if active element is inside root menu content
   */
  if (
    activeElement !== contentElement &&
    contentElement.contains(activeElement)
  ) {
    return true;
  }

  /**
   * Check if active element is inside any child menu (submenu)
   * Find all menu containers (including submenus)
   */
  return getChildPageLayers(contentElement).some(
    ({ surface }) =>
      surface !== activeElement && surface.contains(activeElement)
  );
};

/**
 * Hook for tracking global ArrowDown key press in ContextMenu.
 *
 * This hook monitors keyboard events globally and only handles ArrowDown
 * when the menu or its child elements are focused.
 */
export const useContextMenuKeyboardNavigation = (
  options: UseContextMenuKeyboardNavigationOptions
): UseContextMenuKeyboardNavigationResult => {
  const navigationContentRef = useRef<HTMLDivElement>(null);

  const { isOpen, isAnimatedOpen } = options;

  /**
   * Handles global keyboard events.
   */
  useEffect(() => {
    if (!isOpen && !isAnimatedOpen) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      /**
       * Handle navigation keys: arrows, space, enter
       */
      const navigationKeys = [
        KeyboardKey.ARROW_DOWN,
        KeyboardKey.ARROW_UP,
        KeyboardKey.ARROW_LEFT,
        KeyboardKey.ARROW_RIGHT,
        KeyboardKey.SPACE,
        KeyboardKey.ENTER,
      ];

      if (!navigationKeys.includes(e.key as KeyboardKey)) {
        return;
      }

      /**
       * Access contentRef.current inside the callback to get the latest value
       */
      const contentElement = navigationContentRef.current;

      if (!contentElement) {
        return;
      }

      /**
       * Check if menu or its child elements are focused
       */
      const layers = getPageLayers(contentElement.ownerDocument).snapshot();
      const top = layers[layers.length - 1];

      if (
        top &&
        top.surface !== contentElement &&
        !getChildPageLayers(contentElement).some(
          (child) =>
            child.id === top.id &&
            child.surface.hasAttribute('data-menu-level') &&
            child.surface.dataset.menuLevel !== '1'
        )
      ) {
        return;
      }

      const activeElement = contentElement.ownerDocument.activeElement;

      if (!isFocusInsideMenu(contentElement, activeElement)) {
        e.preventDefault();

        focusDeepestMenuNecessaryItem(contentElement, e.key);
      }
    };

    const doc = navigationContentRef.current?.ownerDocument ?? document;

    doc.addEventListener('keydown', handleKeyDown, true);

    return () => {
      doc.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, isAnimatedOpen, navigationContentRef]);

  return { navigationContentRef };
};
