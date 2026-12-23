import { type RefObject, useLayoutEffect, useState } from 'react';

import { APPEARANCE_ATTRIBUTE_NAME } from '@ui-kit/lib/appearance';
import { isDarkColor, parseColor } from '@ui-kit/lib/color';

/**
 * Checks that an opaque color is dark. A semi-transparent color counts as
 * light: the page under it is light in most places. `undefined` — the value
 * is not a hex, `rgb()` or `color(srgb …)` color.
 */
const isDarkBackground = (color: string) => {
  const rgba = parseColor(color);

  if (!rgba) {
    return undefined;
  }

  return rgba[3] === 1 && isDarkColor(rgba);
};

const appearanceListeners = new Set<() => void>();

/**
 * One observer for every pill: a page shows hundreds of them.
 */
let appearanceObserver: MutationObserver | null = null;

/**
 * Calls the listener when the appearance switches without a reload, returns
 * the unsubscribe function.
 */
const subscribeToAppearance = (listener: () => void) => {
  appearanceListeners.add(listener);

  if (!appearanceObserver) {
    appearanceObserver = new MutationObserver(() => {
      appearanceListeners.forEach((callback) => callback());
    });
    appearanceObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [APPEARANCE_ATTRIBUTE_NAME],
    });
  }

  return () => {
    appearanceListeners.delete(listener);

    if (!appearanceListeners.size) {
      appearanceObserver?.disconnect();
      appearanceObserver = null;
    }
  };
};

/**
 * Returns `true` when the background needs the light text.
 *
 * A hex or `rgb()` color is checked during render. Any other value, such as
 * `var()` or `color-mix()`, is read from the computed style of the element
 * before paint and again on every switch of the appearance.
 */
export const useIsDarkBackground = (
  ref: RefObject<HTMLElement>,
  backgroundColor: string
) => {
  const isDarkValue = isDarkBackground(backgroundColor);
  const shouldMeasure = isDarkValue === undefined && backgroundColor !== '';
  const [isDarkMeasured, setIsDarkMeasured] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;

    if (!shouldMeasure || !element) {
      return undefined;
    }

    const measure = () => {
      const { backgroundColor: computed } = getComputedStyle(element);

      setIsDarkMeasured(isDarkBackground(computed) ?? false);
    };

    measure();

    return subscribeToAppearance(measure);
  }, [ref, shouldMeasure, backgroundColor]);

  return isDarkValue ?? (shouldMeasure && isDarkMeasured);
};
