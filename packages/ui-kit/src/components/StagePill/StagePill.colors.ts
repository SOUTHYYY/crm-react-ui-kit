/**
 * Colors that a pipeline stage can have.
 */
export const STAGE_PILL_COLORS = [
  '#c1c1c1',
  '#fffeb2',
  '#fffd7f',
  '#fff000',
  '#ffeab2',
  '#ffdc7f',
  '#ffce5a',
  '#ffdbdb',
  '#ffc8c8',
  '#ff8f92',
  '#d6eaff',
  '#c1e0ff',
  '#98cbff',
  '#ebffb1',
  '#deff81',
  '#87f2c0',
  '#f9deff',
  '#f3beff',
  '#ccc8f9',
  '#eb93ff',
  '#f2f3f4',
  '#e6e8ea',
  /**
   * Closed stages: won and lost.
   */
  '#ccff66',
  '#d5d8db',
  /**
   * Stages that a new pipeline starts with.
   */
  '#99ccff',
  '#ffff99',
  '#ffcc66',
] as const;

export type StagePillColor = (typeof STAGE_PILL_COLORS)[number];

/**
 * Finds the stage color that matches a color from the data in any letter case.
 * Returns `undefined` for a color outside the set.
 */
export const toStagePillColor = (color: string): StagePillColor | undefined => {
  const normalizedColor = color.toLowerCase();

  return STAGE_PILL_COLORS.find((item) => item === normalizedColor);
};
