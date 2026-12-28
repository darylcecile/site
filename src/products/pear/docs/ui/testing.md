---
title: Test a window
description: Send input without a display. Read the last complete frame and check the result.
keywords: [headless, accessibility, ui.test, ui.tree, ui.audit, ui.find, ui.click, ui.type_text, ui.press_key, screen reader]
---

A **headless** window has no display. It uses the light theme and reduced motion. Use it to test a view from the terminal.

## Read the first frame

`ui.test` opens a headless window and draws once. `ui.tree` gives the items in reading order. Read `name` for the label and `value` for the text in a field.

```pear title="read.pr"
import std.ui as ui

view Order() {
  var fruit = "Bosc"
  Input(mut fruit, label: "Fruit")
}

var window = try ui.test(view { Order() })
for item in ui.tree(window) {
  if item.role == "text_input" {
    print(item.name + ": " + item.value)
  }
}
ui.close(mut window)
```

```output
Fruit: Bosc
```

## Test two clicks

For more than one frame, open the window with `ui.open`. Put **one** `ui.draw` call in a function. Each call location starts a separate root with its own saved state.

```pear test title="basket_test.pr"
import std.testing.{assert, test}
import std.ui as ui

view Basket() {
  var count = 0
  let grams = count * 180
  Column(gap: 12) {
    Status("Weight: " + grams.to_string() + " g")
    Button("Add a pear", on_click: fn() { count += 1 })
  }
}

fn draw_basket(mut window: ui.Ui) {
  ui.draw(mut window, view { Basket() })
}

@test("Two pears weigh 360 g")
fn basket_weight() {
  var window = try ui.open("Basket", headless: true)
  draw_basket(mut window)
  let add = ui.find(window, "button", "Add a pear")
  try assert(add != 0)

  ui.click(mut window, add)
  try assert(ui.find(window, "status", "Weight: 0 g") != 0)
  draw_basket(mut window)
  try assert(ui.find(window, "status", "Weight: 180 g") != 0)

  ui.click(mut window, add)
  draw_basket(mut window)
  try assert(ui.find(window, "status", "Weight: 360 g") != 0)
  try assert(len(ui.audit(window)) == 0)
  ui.close(mut window)
}
```

```output
PASS basket_test.pr:17 Two pears weigh 360 g
1 passed; 0 failed
```

```sh
pear test basket_test.pr
```

`ui.click` sends the event. Before the next draw, `ui.find` still reads **0 g**. The draw runs the action and commits **180 g**. The next click adds to the saved count.

Get the ID before you call `ui.click`. A call to `ui.find` inside `ui.click` borrows the window twice. Pear gives [P204](/diagnostics#p204).

## Test a text field

```pear title="edit.pr"
import std.ui as ui

view Label() {
  var name = ""
  var result = ""
  Column(gap: 4) {
    Text("Name")
    Input(mut name, label: "Name", on_submit: fn() { result = name })
    Status(result)
  }
}

fn redraw(mut window: ui.Ui) {
  ui.draw(mut window, view { Label() })
}

var window = try ui.open("Label", headless: true)
redraw(mut window)
let field = ui.find(window, "text_input", "Name")
ui.type_text(mut window, field, "Ana")
redraw(mut window)
ui.press_key(mut window, "Enter")
redraw(mut window)
print(ui.find(window, "status", "Ana") != 0)
ui.close(mut window)
```

```output
true
```

## Check accessibility

`ui.audit` checks the last frame. Each problem has a `code`, a `name`, and a `message`.

| Code | Correction |
| --- | --- |
| `duplicate-name` | Give each button a specific `name`, such as `Remove Bosc`. |
| `missing-name` | Give the control a label. A hint goes away when the user types. |
| `low-contrast` | Change the text colour or the background. |
| `heading-skip` | Use the next heading level. |

An empty list does not prove that everyone can use the window. Test the window with a screen reader. Use **Tab** and **Shift+Tab** to check the focus order.
