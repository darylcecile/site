---
title: Layout and styles
description: Put widgets in a row or a column. Make a view that accepts other widgets.
keywords: [layout, widgets, Row, Column, Stack, Style, Look, theme, View, child block, component, Canvas, Painter]
---

## Put two controls on one line

Use `Column` for the title and the controls. Put a `Row` inside the column to keep the field and the button together.

```pear norun title="search.pr"
import std.ui as ui

view Search() {
  var query = ""
  Column(gap: 6, style: ui.Style(padding: 16)) {
    Text("Search")
    Row(gap: 8, style: ui.Style(align: ui.center)) {
      Input(mut query, label: "Search", style: ui.Style(grow: 1))
      Button("Clear", disabled: query == "", on_click: fn() {
        query = ""
      })
    }
  }
}

try ui.run("Find a pear", view { Search() })
```

Make the window wider. The field uses the extra space. Type `Bosc` to enable **Clear**.

| Field | Effect |
| --- | --- |
| `padding` | Puts space inside the edge of the column. |
| `gap` | Puts space between children. |
| `grow` | Gives the field a share of the free space. |
| `align` | Sets the position across the row. Here, it centres the controls vertically. |
| `justify` | Sets the position along the row. Use `ui.end` to move the group to the right. |

## Make a reusable group

A `View` parameter accepts a block of widgets. Call `content()` at the location for the block.

```pear norun title="card.pr"
import std.ui as ui
import std.ui.{Style, theme}

let panel = Style(padding: 16, radius: 8, background: theme.surface)

view Card(title: String, content: View) {
  Column(gap: 8, style: panel) {
    Heading(title)
    content()
  }
}

view Delivery() {
  var express = false
  Card("Delivery") {
    Switch(mut express, label: "Express")
    Text(if express { "One day" } else { "Three days" })
  }
}

try ui.run("Order", view { Delivery() })
```

`Card` supplies the heading and the style. `Delivery` supplies the switch and the text. The switch changes `express` in `Delivery`.

## Change the appearance

Use `theme` to follow the system settings. Use a `Look` to change colours or opacity for `hover`, `press`, or `focus`.

```pear module title="buttons.pr"
import std.ui.{Style, Look, theme}

let primary = Style(background: theme.accent, color: theme.on_accent,
  radius: 6, hover: Look(opacity: 0.9), animate_ms: 150)
let danger = primary with { background: theme.danger, color: theme.on_danger }

view Remove(remove: Action) {
  Button("Remove", style: danger, on_click: remove)
}
```

`with` makes a second style. It does not change `primary`. The host runs the animation. If the user selects reduced motion, the appearance changes immediately.

## Draw a shape

Use `Canvas` when the [standard widgets](/std/ui#widgets) cannot show the information. The point `(0, 0)` is the top left corner.

```pear norun title="box.pr"
import std.ui as ui
import std.ui.{Painter, theme}

view Parcel() {
  Canvas(width: 120, height: 80, label: "Box with a centre divider",
    draw: fn(mut pen: Painter) {
      pen.rect(0, 0, 120, 80, theme.surface)
      pen.line(60, 0, 60, 80, theme.text, width: 2)
    })
}

try ui.run("Parcel", view { Parcel() })
```

Give the canvas a label that explains the picture. Use `decorative: true` without a label only if the picture gives no information.
