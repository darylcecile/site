---
title: std.ui
description: Open a window, build a view, and read the result.
keywords: [UI, window, widgets, controls, layout, UiError, ui.run, ui.draw, ui.open, ui.test, accessibility]
---

```pear signature
import std.ui as ui
```

Start with [Your first UI](/ui). Use [std.desktop](/std/desktop) for GTK or AppKit controls.

## Windows

```pear signature
fn run(title: String, content: View) fails UiError
fn open(title: String, width: Nat = 640, height: Nat = 480,
  headless: Bool = false) -> Ui fails UiError
fn next(mut ui: Ui) -> Bool fails UiError
fn draw(mut ui: Ui, content: View)
fn close(mut ui: Ui)
fn test(content: View) -> Ui fails UiError
```

| Function | Use |
| --- | --- |
| `run` | Open a window and run the loop until the user closes the window. |
| `open` | Make a window for [your own loop](/ui/performance#control-the-frame-loop) or a test. |
| `next` | Wait for a frame or a close request. A headless window returns `true` immediately. |
| `draw` | Process events and [build a frame](/ui/rendering). Use the same call location for each draw. |
| `close` | Release the window and its saved state. |
| `test` | Open a headless window and draw the first frame. |

Give `run`, `draw`, or `test` a `view` block with one root call.

```pear title="title.pr"
import std.ui as ui

var window = try ui.test(view { Heading("Orders") })
print(ui.find(window, "heading", "Orders") != 0)
ui.close(mut window)
```

```output
true
```

## Widgets

Use widget names directly in a view. Each widget accepts a [style](/ui/layout). A view with the same name as a widget takes precedence.

| Widget | Arguments and use |
| --- | --- |
| `Column`, `Row` | Put children below or beside one another. `gap` sets the space. |
| `Stack` | Put the last child on top of the other children. |
| `Scroll` | Let the user scroll the contents. Use `label` to name the area. |
| `LazyColumn` | Give a `row_height`, a `label`, and one [list loop](/ui/performance#build-only-the-rows-in-view). |
| `Spacer`, `Divider` | Fill free space or draw a line between groups. |
| `Text`, `Heading`, `Status` | Give a `String`. A heading also accepts a `level` from 1 to 6. |
| `Button` | Give the text and `on_click`. Use `disabled` to prevent a click or `name` for a screen reader. |
| `Input` | Give a `mut` string and a `label`. Options include `hint`, `password`, `multiline`, and `on_submit`. |
| `Checkbox`, `Switch` | Give a `mut` boolean and a `label`. |
| `Slider` | Give a `mut` float and a `label`. The defaults are `minimum: 0`, `maximum: 1`, and `step: 0.01`. |
| `Progress` | Give a value from 0 to 1 and a `label`. |
| `Canvas` | Give `width`, `height`, a `draw` function, and a `label` or `decorative: true`. |

`Input`, `Slider`, and `Progress` do not draw the label. Use `Text` for the visible name.

```pear norun title="level.pr"
import std.ui as ui

view Level() {
  var level = 0.5
  Column(gap: 8) {
    Text("Fill level")
    Slider(mut level, label: "Fill level", step: 0.1)
    Text("Tank")
    Progress(level, label: "Tank")
  }
}

try ui.run("Tank", view { Level() })
```

Move the slider. `Progress` reads the same value. See [State and actions](/ui/state).

## Signals

```pear signature
fn signal[T](value: T) -> Signal[T]
fn set[T](mut target: Signal[T], value: T)
```

Read the value with `get()`. Use `set` in an action to replace it. See [Compare a version instead of a list](/ui/performance#compare-a-version-instead-of-a-list).

## Input and inspection

```pear signature
fn tree(window: Ui) -> List[Accessible]
fn audit(window: Ui) -> List[Issue]
fn find(window: Ui, role: String, name: String) -> Nat
fn click(mut window: Ui, id: Nat)
fn type_text(mut window: Ui, id: Nat, value: String)
fn press_key(mut window: Ui, key: String)
fn screenshot(window: Ui, path: String) fails UiError
```

`tree`, `audit`, and `find` read the last complete frame. `find` returns `0` if no role and name match. [Draw again after each input](/ui/testing).

`screenshot` writes a PNG file. It needs a graphics adapter, even for a headless window.

## Limits

Use windows only in the main task. You can open one window with a display at a time. This limit does not apply to headless windows.

| Item | Maximum |
| --- | --- |
| Widgets in a frame | 65,536 |
| Canvas commands in a frame | 100,000 |
| Text in a frame | 16 MiB |
| One string or the text of one canvas | 1 MiB |
| Levels of view calls and child blocks | 127 |

Use a native target. A [WebAssembly](/webassembly) build stops if you import `std.ui`.
