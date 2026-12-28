---
title: Desktop programs
description: Make a window with buttons and text fields.
keywords: [GUI, window, button, UI, GTK, AppKit, form, control, event, widget]
---

Use [std.ui](/ui) to describe a window with views. Pear then updates the widgets for you.

This page uses `std.desktop` instead. It gives you system controls and an event loop. On Linux, [install GTK 3](/install#add-desktop-programs-on-ubuntu) first.

## A window with a button

```pear norun title="counter.pr"
import std.desktop as desk

var window = try desk.open("Pear counter")
let label = try desk.label(mut window, "0 pears")
let add = try desk.button(mut window, "Add a pear")

var count = 0

while true {
  let event = try desk.next_event(mut window)
  if event.closed() { break }

  if event.control == add {
    count += 1
    try desk.set_text(mut window, label, count.to_string() + " pears")
  }
}
```

A desktop program has three parts:

1. Open a window.
2. Add the controls. Each function gives you the number of the control.
3. Wait for an event, and do something. Continue until the user closes the window.

`next_event` shows the window and waits for the user.

## Read the event

An event has these fields:

| Field | Contents |
| --- | --- |
| `control` | The number of the control that the user changed |
| `text` | The new text of a text field |
| `value` | The new value of a checkbox, a slider, or a list |

`event.closed()` is true when the user closes the window.

## Put controls in rows and columns

A layout is also a control. Give its number to `parent`. The control then goes in that layout.

```pear norun title="form.pr"
import std.desktop as desk

var window = try desk.open("Order", width: 360, height: 200)

let form = try desk.grid(mut window, 2, gap: 8, padding: 16)
try desk.label(mut window, "Name", parent: form)
let name = try desk.text_field(mut window, parent: form)
try desk.label(mut window, "Fruit", parent: form)
let fruit = try desk.dropdown(mut window, ["Anjou", "Bosc"], parent: form)
let send = try desk.button(mut window, "Send")

var customer = ""
var selected = 0

while true {
  let event = try desk.next_event(mut window)
  if event.closed() { break }
  if event.control == name { customer = event.text + "" }
  if event.control == fruit { selected = event.value }
  if event.control == send { print(customer) }
}
```

- `row` puts controls side by side.
- `column` puts controls one below the other.
- `grid` makes a table with a fixed number of columns.
- `scroll` makes an area that can move. Put one layout in it.

The [desktop module](/std/desktop) has the full list of controls.

## Rules

- Use the window only in the main task.
- A window has one owner. It closes when its owner ends.
- A desktop program does not operate in WebAssembly.
