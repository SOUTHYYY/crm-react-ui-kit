import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ForwardedRef,
  type RefObject,
} from 'react';

import { flushSync } from 'react-dom';

import { mergeRefs } from '@ui-kit/lib/utils';

import {
  getChildPageLayers,
  getPageLayers,
  updateLayerTrigger,
} from '@ui-kit/lib/layers/pageLayers';

import type { ContentProps } from '../../components/Content/Content.props';

import type { MenuLayerOptions } from './useMenuLayer.types';

import { getMenuPointer } from './menuPointer';

export const useMenuLayer = ({
  isOpen,
  triggerRef,
  close,
  onEscapeKeyDown,
  onPointerDownOutside,
  restoreFocus,
}: MenuLayerOptions) => {
  const [surface, setSurface] = useState<HTMLElement | null>(null);
  const callbacks = useRef({ close, onEscapeKeyDown, restoreFocus });
  const vetoedPresses = useRef(new WeakSet<PointerEvent>());

  useLayoutEffect(() => {
    callbacks.current = { close, onEscapeKeyDown, restoreFocus };
  });

  useLayoutEffect(() => {
    if (!isOpen || !surface) {
      return;
    }

    const trigger = triggerRef.current ?? surface;

    const doc = surface.ownerDocument;
    const registry = getPageLayers(doc);
    const pointer = getMenuPointer(doc);
    let mounted = true;

    const unregister = registry.register({
      trigger,
      surface,
      requestClose: (reason) => {
        if (reason === 'outside') {
          const press = pointer.current();

          const dismiss = () => {
            if (mounted && !(press && vetoedPresses.current.has(press))) {
              callbacks.current.close(reason);
            }
          };

          /**
           * Radix delivers touch outside callbacks during click bubbling.
           */
          if (press?.pointerType === 'touch') {
            setTimeout(dismiss, 0);
          } else {
            dismiss();
          }

          return;
        }

        const focused = doc.activeElement;
        const openingTrigger = triggerRef.current;

        flushSync(() => callbacks.current.close(reason));

        if (
          !surface.isConnected &&
          openingTrigger?.isConnected &&
          (doc.activeElement === focused || doc.activeElement === doc.body)
        ) {
          callbacks.current.restoreFocus?.(openingTrigger);
        }
      },
    });

    const handleKey = (event: KeyboardEvent) => {
      if (
        event.key !== 'Escape' ||
        event.keyCode === 229 ||
        event.repeat ||
        event.isComposing ||
        event.defaultPrevented
      ) {
        return;
      }

      const layers = registry.snapshot();

      if (layers[layers.length - 1]?.surface === surface) {
        callbacks.current.onEscapeKeyDown?.(event);

        if (!mounted) {
          event.preventDefault();
        }
      }
    };

    doc.addEventListener('keydown', handleKey, true);

    return () => {
      mounted = false;
      unregister();
      doc.removeEventListener('keydown', handleKey, true);
    };
  }, [isOpen, surface, triggerRef]);

  const handlePointerDownOutside: NonNullable<
    ContentProps['onPointerDownOutside']
  > = (event) => {
    if (surface) {
      const layers = getPageLayers(surface.ownerDocument).snapshot();

      if (layers[layers.length - 1]?.surface === surface) {
        onPointerDownOutside?.(event);

        if (event.defaultPrevented) {
          vetoedPresses.current.add(event.detail.originalEvent);
        }
      }
    }

    event.preventDefault();
  };

  return { setSurface, handlePointerDownOutside };
};

/**
 * A portalled picker or an independent menu owns its interaction until it closes.
 */
export const hasNestedPanel = (trigger: HTMLElement | null) => {
  if (!trigger) {
    return false;
  }

  const layer = getPageLayers(trigger.ownerDocument)
    .snapshot()
    .find((entry) => entry.trigger === trigger);

  return getChildPageLayers(layer?.surface ?? null).some(
    ({ surface }) =>
      !surface.hasAttribute('data-menu-level') ||
      surface.dataset.menuLevel === '1'
  );
};

/**
 * Keeps an open layer attached to its current trigger without moving its descendants.
 */
export const useMenuTriggerRef = <T extends HTMLElement>(
  trigger: RefObject<T>,
  panel: RefObject<HTMLElement>,
  forwarded: ForwardedRef<T>
) =>
  useMemo(
    () =>
      mergeRefs<T>(trigger, forwarded, (node) => {
        if (panel.current) {
          updateLayerTrigger(panel.current, node ?? panel.current);
        }
      }),
    [trigger, panel, forwarded]
  );
