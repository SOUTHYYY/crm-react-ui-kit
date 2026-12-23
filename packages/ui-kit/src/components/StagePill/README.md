# StagePill

Shows a pipeline stage together with the name of its pipeline.

```tsx
import {
  StagePill,
  StagePillPrimaryTheme,
  toStagePillColor,
} from '@kommo-crm/crm-react-ui-kit/StagePill';

<StagePill theme={StagePillPrimaryTheme}>
  <StagePill.Pipeline>{pipeline.name}</StagePill.Pipeline>
  <StagePill.Stage color={toStagePillColor(stage.color) ?? '#e6e8ea'}>
    {stage.name}
  </StagePill.Stage>
</StagePill>;
```

| Part                 | Element            | Purpose                                                     |
| -------------------- | ------------------ | ----------------------------------------------------------- |
| `StagePill`          | `span`             | Frame and layout of the parts. Takes the required `theme`.  |
| `StagePill.Pipeline` | `span`             | Name of the pipeline.                                       |
| `StagePill.Stage`    | `span` (ColorPill) | Name of the stage on its color. Takes the required `color`. |

Both parts are required, the pipeline comes first. `ref`, `className`, `style` and the rest attributes of a part go to its own element.

## Color

`color` accepts only `StagePillColor`, the closed set of stage colors in lower case. A color from the data is a plain string, so pass it through `toStagePillColor`: it ignores the letter case and returns `undefined` for a color outside the set. The fallback is up to the consumer.

## Width

The pill is as wide as its content and shrinks in a narrower parent. When two long names do not fit, they get the same width. A short name stays whole, and the long one takes the rest. A parent that takes its own width from the content, such as `inline-block`, `fit-content` or a cell of a table with the automatic layout, grows with long names: limit the width of the pill there.

Limit the width with `className` or `style` on the root. A limit on a part is set in pixels: a percentage is counted from the column of the part, not from the pill.

A grid inside the root splits the width, and the parts have no width rules. ColorPill sets its own `max-width`, so a rule of the stage for the same property would win or lose by the order in which the stylesheets are loaded.

## Theming

`StagePillPrimaryTheme` works in both appearances. The `--crm-ui-kit-stage-pill-pipeline-*` variables style the pipeline name, the other variables style the frame. Change the space between the parts with `--crm-ui-kit-stage-pill-gap`: the parts lie in an inner element, so `gap` and `justify-content: space-between` on the root have no effect. The stage always has `ColorPillPrimarySmallTheme`.

## Accessibility

The pill is not interactive: it has no role and no `tabindex`. To make it a trigger, put it inside a `button` or a link. Each part shows its text in the browser tooltip. `title` replaces the tooltip, an empty `title` removes it.
