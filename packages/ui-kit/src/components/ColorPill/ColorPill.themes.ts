type ColorPillThemeKey =
  | '--crm-ui-kit-color-pill-font'
  | '--crm-ui-kit-color-pill-font-weight'
  | '--crm-ui-kit-color-pill-size-s-height'
  | '--crm-ui-kit-color-pill-size-s-padding'
  | '--crm-ui-kit-color-pill-size-s-font-size'
  | '--crm-ui-kit-color-pill-size-s-line-height'
  | '--crm-ui-kit-color-pill-size-m-height'
  | '--crm-ui-kit-color-pill-size-m-padding'
  | '--crm-ui-kit-color-pill-size-m-font-size'
  | '--crm-ui-kit-color-pill-size-m-line-height'
  | '--crm-ui-kit-color-pill-border-radius'
  | '--crm-ui-kit-color-pill-color'
  | '--crm-ui-kit-color-pill-background-color';

export type ColorPillThemeType = {
  [K in ColorPillThemeKey]: string;
};

export const ColorPillPrimaryTheme: ColorPillThemeType = {
  '--crm-ui-kit-color-pill-font': 'PT Sans',
  '--crm-ui-kit-color-pill-font-weight': '400',
  '--crm-ui-kit-color-pill-size-s-height': '18px',
  '--crm-ui-kit-color-pill-size-s-padding': '0 6px',
  '--crm-ui-kit-color-pill-size-s-font-size': '13px',
  /**
   * Follows the height of the pill: a lower line cuts tall marks, such as Thai
   * ones. Without `- 1px` the text moves by half a pixel from the design.
   */
  '--crm-ui-kit-color-pill-size-s-line-height':
    'calc(var(--crm-ui-kit-color-pill-size-s-height) - 1px)',
  '--crm-ui-kit-color-pill-size-m-height': '24px',
  '--crm-ui-kit-color-pill-size-m-padding': '0 6px',
  '--crm-ui-kit-color-pill-size-m-font-size': '13px',
  '--crm-ui-kit-color-pill-size-m-line-height':
    'calc(var(--crm-ui-kit-color-pill-size-m-height) - 1px)',
  '--crm-ui-kit-color-pill-border-radius':
    'var(--crm-ui-kit-border-radius-default)',
  /** Not `palette-text-primary`: colors of statuses stay light in the dark appearance. */
  '--crm-ui-kit-color-pill-color': 'var(--crm-ui-kit-color-onyx)',
  '--crm-ui-kit-color-pill-background-color':
    'var(--crm-ui-kit-color-baby-blue-eyes)',
};
