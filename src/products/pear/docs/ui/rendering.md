---
title: The rendering model
description: Follow one click from the old frame to the new frame.
keywords: [render, rendering model, data flow, update pass, build pass, retained tree, immediate mode, redraw, commit, state]
---

A **frame** describes the window at one time. Pear runs the view from the start to describe a frame. The native part of `std.ui`, the **host**, keeps the previous widget tree.

```text
Input event -> update pass -> saved data
                                  |
                                  v
Screen <- host compares trees <- build pass
```

## The first frame

This view uses the same calculation as [the basket](/ui). It shows only the weight and the button.

```pear norun title="weight.pr"
import std.ui as ui

view Weight() {
  var count = 0
  let grams = count * 180
  Column(gap: 8) {
    Status("Weight: " + grams.to_string() + " g")
    Button("Add a pear", on_click: fn() { count += 1 })
  }
}

try ui.run("Order", view { Weight() })
```

There is no input event yet. Pear starts with a **build pass**. It reads `count`, calculates `grams`, and gives the host the widgets. It does not run the button action.

```text
Column
  Status  "Weight: 0 g"
  Button  "Add a pear"
```

The host calculates the size and position of each widget. It prepares the text, draws the window, and supplies the accessibility tree.

## One click, two passes

Select **Add a pear**. The host gives Pear an event that identifies the button.

| Step | What happens | Weight in the last complete frame |
| --- | --- | --- |
| Update pass | Pear runs the view from the start. It restores `count` as `0`. | 0 g |
| Button action | Pear finds the target, runs `count += 1` once, and saves `1`. The update pass ends. | 0 g |
| Build pass | Pear runs the view again. It reads `1` and calculates `180`. No action runs. | 0 g |
| Commit | The host accepts the complete tree. The new status replaces the old status. | 180 g |

The `Status` call comes **before** the button. It still shows the new weight. Pear does not display the partial result of the update pass.

The host commits a build before Pear handles the next event. If an action removes a button, a pending event for that button cannot activate it.

## What the host keeps

Pear describes the widgets again. The host does not create a new window each time. It matches widgets by parent, call location, and [row key](/ui/lists).

| Change | Work |
| --- | --- |
| `Weight: 0 g` becomes `Weight: 180 g` | The host prepares the new text. It repeats layout and drawing where necessary. |
| The pointer moves over the button | The host changes the button appearance. It does not run the action. |
| The user moves the text cursor | The host keeps the cursor and focus. The program does not need a variable for each one. |
| Nothing changes | An idle window does not need new frames. |

This model combines an **immediate** description with a **retained** tree. A read of `count` does not register a subscription. You do not call a function to refresh `Status`.

## Frame timing

`ui.run` controls the loop. For a window with a display, `ui.next` waits until the window needs a frame. Pear does not rebuild the tree on a timer.

For example, a scroll can move the widgets that the host already has. If a `LazyColumn` needs more rows, the host requests a build.

See [Frame timing and performance](/ui/performance) for the loop and a way to measure `ui.draw`.

## Why the view must only read data

The compiler converts views and actions to ordinary Pear code. It checks ownership and effects. The host does not store a Pear function to call later.

This view would add a pear each time Pear looked for the button or built a frame:

```pear title="wrong.pr"
view Weight() {
  var count = 0
  count += 1
  Text(count.to_string())
}
```

```error
P610  wrong.pr:3:3
  count += 1
  ^^^^^
A view cannot change this value while building. Move the change into an action or pass `mut` to a widget.
```

Put the change in an action. Keep calculations such as `count * 180` in the view. See [State and actions](/ui/state).
