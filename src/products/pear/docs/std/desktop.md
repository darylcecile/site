---
title: std.desktop
description: Windows, layouts, and controls.
keywords: [window, button, slider, dropdown, checkbox, text field, grid, GUI, DesktopError, event]
---

```pear signature
import std.desktop as desk
```

The guide [Desktop programs](/desktop-programs) shows a full program with system controls. For views and automatic updates, use [std.ui](/std/ui).

## Windows

```pear signature
fn open(title: String, width: Nat = 480, height: Nat = 360) -> Window fails DesktopError
fn close(mut window: Window) fails DesktopError
fn next_event(mut window: Window) -> Event fails DesktopError
```

`next_event` shows the window and waits. The width and the height are 1 to 32767.

An `Event` has the fields `control: Nat`, `text: String`, and `value: Nat`. Its function `closed()` is `true` when the user closes the window.

## Layouts

```pear signature
fn column(mut window: Window, parent: Nat = 0, gap: Nat = 8, padding: Nat = 0) -> Nat fails DesktopError
fn row(mut window: Window, parent: Nat = 0, gap: Nat = 8, padding: Nat = 0) -> Nat fails DesktopError
fn grid(mut window: Window, columns: Nat, parent: Nat = 0, gap: Nat = 8, padding: Nat = 0) -> Nat fails DesktopError
fn scroll(mut window: Window, parent: Nat = 0) -> Nat fails DesktopError
```

Each function gives the number of the layout. Use this number as `parent`. The number 0 is the window. A `scroll` layout can contain one item only.

## Controls

```pear signature
fn label(mut window: Window, text: String, parent: Nat = 0) -> Nat fails DesktopError
fn button(mut window: Window, text: String, parent: Nat = 0) -> Nat fails DesktopError
fn text_field(mut window: Window, text: String = "", parent: Nat = 0) -> Nat fails DesktopError
fn checkbox(mut window: Window, text: String, checked: Bool = false, parent: Nat = 0) -> Nat fails DesktopError
fn slider(mut window: Window, minimum: Nat, maximum: Nat, value: Nat, parent: Nat = 0) -> Nat fails DesktopError
fn dropdown(mut window: Window, items: List[String], selected: Nat = 0, parent: Nat = 0) -> Nat fails DesktopError
```

| Control | The event contains |
| --- | --- |
| `button` | The number of the control |
| `text_field` | The new text in `text` |
| `checkbox` | 1 or 0 in `value` |
| `slider` | The number in `value` |
| `dropdown` | The position of the item in `value`. The first position is 0. |

A `label` gives no events.

## Change a control

```pear signature
fn set_text(mut window: Window, control: Nat, text: String) fails DesktopError
fn set_value(mut window: Window, control: Nat, value: Nat) fails DesktopError
```

```pear norun title="slider.pr"
import std.desktop as desk

var window = try desk.open("Weight")
let grams = try desk.slider(mut window, 0, 500, 180)
let label = try desk.label(mut window, "180 g")

while true {
  let event = try desk.next_event(mut window)
  if event.closed() { break }
  if event.control == grams {
    try desk.set_text(mut window, label, event.value.to_string() + " g")
  }
}
```

## Limits

- This module operates on macOS and Linux with a screen.
- Use it only in the main task.
- You cannot record its events for a [replay](/replay).
