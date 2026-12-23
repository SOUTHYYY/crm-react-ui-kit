import {
  type CSSProperties,
  type RefObject,
  useLayoutEffect,
  useState,
} from 'react';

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
 * Checks the computed background of the element, as the browser resolved
 * `var()`, `color-mix()`, the `style` and the classes of the consumer.
 */
const isDarkComputedBackground = (element: HTMLElement) =>
  isDarkBackground(getComputedStyle(element).backgroundColor) ?? false;

interface RootProps {
  /**
   * Tag of the root element.
   */
  tag: string;
  /**
   * Classes of the consumer on the root element.
   */
  className?: string;
  /**
   * Style of the consumer on the root element.
   */
  style?: CSSProperties;
}

/**
 * Returns `true` when the background needs the light text.
 *
 * A hex or `rgb()` color is checked during render. Any other value, such as
 * `var()` or `color-mix()`, is read from the computed style of the element
 * before paint and again on every switch of the appearance.
 */
export const useIsDarkBackground = (
  ref: RefObject<HTMLElement>,
  backgroundColor: string,
  { tag, className, style }: RootProps
) => {
  /**
   * Treats a missing color as empty: JS code and server data may pass `null`.
   */
  const color = backgroundColor || '';
  const isDarkValue = isDarkBackground(color);
  const shouldMeasure = isDarkValue === undefined && color !== '';
  const [isDarkMeasured, setIsDarkMeasured] = useState(false);

  /**
   * Measures again on a change of the root props: another tag replaces the
   * element, `style` and the classes of the consumer change its background.
   */
  useLayoutEffect(() => {
    const element = ref.current;

    if (!shouldMeasure || !element) {
      return undefined;
    }

    const measure = () => {
      setIsDarkMeasured(isDarkComputedBackground(element));
    };

    measure();

    /**
     * Measures again at the end of a transition: before it the computed style
     * holds the background of its start.
     */
    element.addEventListener('transitionend', measure);

    const unsubscribe = subscribeToAppearance(measure);

    return () => {
      element.removeEventListener('transitionend', measure);
      unsubscribe();
    };
  }, [ref, shouldMeasure, color, tag, className, style]);

  return isDarkValue ?? (shouldMeasure && isDarkMeasured);
};
