---
title: Frame timing and performance
description: Measure the time for a draw. Use lazy rows, cached views, and signals to reduce the work.
keywords: [UI, frame timing, event loop, timer, ui.next, ui.draw, cache, cached view, LazyColumn, Signal, ui.set, get, performance]
---

## Control the frame loop

`ui.run` does this work for you. Write the loop yourself to do work between frames.

```pear norun title="timing.pr"
import std.ui as ui
import std.temporal as time

view Counter() {
  var count = 0
  Button("Count: " + count.to_string(), on_click: fn() { count += 1 })
}

var window = try ui.open("Counter", width: 320, height: 160)
while try ui.next(mut window) {
  let before = try time.monotonic()
  ui.draw(mut window, view { Counter() })
  let elapsed = try time.monotonic() - before
  print(elapsed)
}
ui.close(mut window)
```

| Operation | When it runs |
| --- | --- |
| `ui.next` | Waits until the window needs a frame. It returns `false` when the user closes the window. |
| `ui.draw` | Processes pending events and builds the frame. It does not run at a fixed rate. |
| `ui.close` | Releases the window and its saved state after the loop. |

Leave the window idle. Pear does not build frames on a timer. The host can change focus, move the cursor, or run an animation without a new build.

> [!CAUTION]
> In a headless window, `ui.next` returns `true` immediately. Use a fixed number of [test draws](/ui/testing) instead of this loop.

## Measure a draw

```sh
pear compile timing.pr -O 2 -o timing
./timing
```

Select the button several times. Each number is the elapsed time in milliseconds for one `ui.draw` call. A short call can give `0`.

Start the clock **after** `ui.next`. Otherwise, the measurement includes the time that you wait for input. It does not measure when the screen shows the frame.

Pear has a [design target](https://github.com/darylcecile/pear/blob/main/docs/performance.md#user-interface-targets) of at most 4 ms of CPU time per frame. This target is for one change in 1,000 widgets in a release build. It is not a measured result or a limit on elapsed time.

## Select a tool

| Problem | First change |
| --- | --- |
| Most rows are outside the window. | Use `LazyColumn`. |
| A costly view often gets the same inputs. | Use `cached view`. |
| A cached view must compare a large value. | Pass a `ui.Signal` instead. |

## Build only the rows in view

```pear norun title="rows.pr"
import std.ui as ui
import std.data as data

view Orders(numbers: List[Int]) {
  LazyColumn(row_height: 32, label: "Orders") {
    for number in numbers {
      Text("Order " + number.to_string())
    }
  }
}

let numbers = data.range(1, 10001)
try ui.run("Orders", view { Orders(numbers) })
```

The list has 10,000 items. Pear builds only the rows in or near the visible area. A scroll that needs new rows can cause a build.

Use one `for` loop over a `List`. Each cycle gives one row. All rows must have the same height.

## Reuse a view

```pear norun title="total.pr"
import std.ui as ui

cached view Total(weights: List[Nat]) {
  Text("Boxes: " + len(weights).to_string())
}

view Order() {
  var wrap = false
  Column(gap: 8) {
    Total([180, 220])
    Checkbox(mut wrap, label: "Wrap the boxes")
  }
}

try ui.run("Order", view { Order() })
```

Select the checkbox. Pear runs `Order` again. The inputs to `Total` are equal, so Pear can reuse its previous widgets.

A cached view cannot have actions or `mut`, `View`, or `Action` parameters. Give it inputs that Pear can compare. Do not read a global variable, even through a function.

## Compare a version instead of a list

```pear norun title="stock.pr"
import std.ui as ui

cached view Stock(fruit: ui.Signal[List[String]]) {
  Column(gap: 4) {
    for name in fruit.get() { Text(name) }
  }
}

view Shop() {
  var fruit = ui.signal(["Anjou", "Bosc"])
  Column(gap: 8) {
    Stock(fruit)
    Button("Only Bosc", on_click: fn() {
      ui.set(mut fruit, ["Bosc"])
    })
  }
}

try ui.run("Shop", view { Shop() })
```

| Call | Result |
| --- | --- |
| `ui.signal(...)` | Keeps a value and a version together. |
| `fruit.get()` | Reads the value for this build. |
| `ui.set(mut fruit, ...)` | Replaces the value in the action and gives it a new version. |

The cache compares versions, not the items in the list. After **Only Bosc**, the version changes. `Stock` runs again and shows one name.
