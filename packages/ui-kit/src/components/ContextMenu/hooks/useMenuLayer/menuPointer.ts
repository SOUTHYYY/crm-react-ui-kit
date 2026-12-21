/**
 * Tracks the pointer that can move focus before the registry receives its click.
 */
const observePointer = (doc: Document) => {
  let press: PointerEvent | undefined;
  let active = false;
  let clicking = false;
  let clearTimer: ReturnType<typeof setTimeout> | undefined;
  const capture = doc.defaultView ?? doc;

  const clear = () => {
    active = false;
    clicking = false;
    press = undefined;
  };

  capture.addEventListener(
    'pointerdown',
    (event: Event) => {
      clearTimeout(clearTimer);
      press = event as PointerEvent;
      active = true;
      clicking = false;
    },
    true
  );
  capture.addEventListener('pointercancel', clear, true);
  capture.addEventListener('keydown', clear, true);
  capture.addEventListener(
    'pointerup',
    () => {
      clearTimer = setTimeout(() => {
        active = false;
      }, 0);
    },
    true
  );
  capture.addEventListener(
    'click',
    (event: Event) => {
      if (!(event as MouseEvent).detail) {
        clear();
      }

      clearTimeout(clearTimer);
      clicking = true;
      clearTimer = setTimeout(clear, 0);
    },
    true
  );

  return {
    current: () => press,
    isActive: () => active || clicking,
    isClick: () => clicking,
  };
};

const pointers = new WeakMap<Document, ReturnType<typeof observePointer>>();

export const getMenuPointer = (doc: Document) => {
  const existing = pointers.get(doc);

  if (existing) {
    return existing;
  }

  const pointer = observePointer(doc);

  pointers.set(doc, pointer);

  return pointer;
};
