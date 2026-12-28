---
title: Your first UI
description: Make a window that shows the weight of the pears in a basket.
keywords: [user interface, GUI, std.ui, window, view, widget, button, counter, declarative]
---

A **view** describes part of a user interface (UI). A **widget** is one item in the view, such as a button.

Use `std.ui` to describe what the user sees for each value of your data. Pear updates the window when the data changes.

## Make a basket

1. [Install Pear](/install) on macOS or Ubuntu.
2. Save this program as `basket.pr`.

```pear norun title="basket.pr"
import std.ui as ui

view Basket() {
  var count = 0
  let grams = count * 180

  Column(gap: 12, style: ui.Style(padding: 20)) {
    Heading("Basket")
    Text("Pears: " + count.to_string())
    Status("Weight: " + grams.to_string() + " g")
    Button("Add a pear", on_click: fn() { count += 1 })
  }
}

try ui.run("Order", view { Basket() })
```

3. Run the program in a terminal.

```sh
pear run basket.pr
```

4. Select **Add a pear** two times.

| When | Number | Weight |
| --- | --- | --- |
| The window opens | Pears: 0 | Weight: 0 g |
| After the first click | Pears: 1 | Weight: 180 g |
| After the second click | Pears: 2 | Weight: 360 g |

Close the window to end `ui.run`. To try the same steps without a display, [test the window](/ui/testing).

## Read the program

| Code | What it does |
| --- | --- |
| `view Basket()` | Declares a view. A view has no return type. |
| `var count = 0` | Sets the initial number. Pear keeps this number between calls. |
| `let grams = count * 180` | Calculates the weight from the current number. |
| `Column` | Puts the widgets below one another in the order of the calls. |
| `Status` | Shows a message. A screen reader can announce a change. |
| `on_click: fn() { count += 1 }` | Gives the button an action. Each click adds one pear. |
| `view { Basket() }` | Gives the window one root call. The root is the start of the view tree. |

In a view, use widget names such as `Button` without `ui.`. Use `ui.` for functions and types from the module.

## Select a window module

| Use | If you want to |
| --- | --- |
| [std.ui](/std/ui) | Describe the window with views. Let Pear update the widgets. |
| [std.desktop](/desktop-programs) | Use GTK or AppKit controls. Read events and change each control yourself. |

`std.ui` does not need GTK. To show a window, you need a display and a graphics driver.

Read [The rendering model](/ui/rendering) to see why one click changes two lines of text.
