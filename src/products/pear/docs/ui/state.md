---
title: State and actions
description: Keep data in one view. Give other views permission to read or change the data.
keywords: [UI, state, data flow, binding, mut, input, on_submit, Action, parent, child, uses, effects]
---

**State** is data that a view keeps between calls. An **action** is code that runs for an event, such as a click.

## Select the owner

Keep the data in the nearest view that contains all the widgets that need it. Here, the input and the label need the same name.

```pear norun title="order.pr"
import std.ui as ui

view NameField(mut name: String) {
  Column(gap: 4) {
    Text("Name")
    Input(mut name, label: "Name")
  }
}

view Label(name: String) {
  Text("Order for: " + name)
}

view Order() {
  var name = ""
  Column(gap: 8) {
    NameField(mut name)
    Label(name)
  }
}

try ui.run("Order", view { Order() })
```

Type `Ana` in the field. The label shows `Order for: Ana`.

| Code | Access to `name` |
| --- | --- |
| `var name = ""` | `Order` owns the saved value. |
| `NameField(mut name)` | The child borrows the value with permission to change it. |
| `Input(mut name, ...)` | On an edit, the widget puts the new text in the same value. |
| `Label(name)` | The child reads the current value. It cannot change it. |

The input does not need an action for each letter. Use `on_submit` for a separate operation when the user presses **Enter**.

## Keep a draft separate from a result

The user can edit the address before a button or a key confirms the change.

```pear norun title="address.pr"
import std.ui as ui

view Address(mut draft: String, apply: Action) {
  Column(gap: 8) {
    Text("Address")
    Input(mut draft, label: "Address", on_submit: apply)
    Button("Apply", on_click: apply)
  }
}

view Parcel() {
  var draft = ""
  var address = ""
  Column(gap: 12) {
    Address(mut draft, apply: fn() { address = draft })
    Status("Send to: " + address)
  }
}

try ui.run("Parcel", view { Parcel() })
```

| User input | `draft` | `address` |
| --- | --- | --- |
| Type `York` | `"York"` | `""` |
| Select **Apply** or press **Enter** | `"York"` | `"York"` |
| Add ` Road` | `"York Road"` | `"York"` |

`Action` lets the parent supply the operation. `Address` does not need access to `address`.

To call an `Action` parameter from your own action, call it last. Pear ends the child action before it runs the parent action. This releases the borrow first.

```pear module title="clear.pr"
view Clear(mut draft: String, after_clear: Action) {
  Button("Clear", on_click: fn() {
    draft = ""
    after_clear()
  })
}
```

## How long a value stays

| Declaration | Lifetime |
| --- | --- |
| `var` directly in a view | Pear restores the value for the same view instance. It releases the value when the instance goes away. |
| `let` in a view | Pear calculates the value again when it runs this code. |
| `var` inside an `if` block | The value is temporary. It does not become saved state. |
| `var` outside `ui.run` | The caller owns the value. The caller can read it after the window closes. |

Two calls to `Parcel()` have separate drafts. To keep a draft when you remove a child view, put the draft in the parent.

```pear norun title="read-after-close.pr"
import std.ui as ui

view Choice(mut wrap: Bool) {
  Checkbox(mut wrap, label: "Wrap the parcel")
}

var wrap = false
try ui.run("Options", view { Choice(mut wrap) })
print(wrap)
```

Select the checkbox. Close the window. The terminal shows `true`.

## Use a file in an action

Declare the [effect](/effects) on the view. Use `match` to handle both results. You cannot use `try` in a view or an action.

```pear norun title="save.pr"
import std.ui as ui
import std.files.{Files}

view Note() uses Files {
  var note = ""
  var result = ""
  Column(gap: 8) {
    Text("Note")
    Input(mut note, label: "Note", multiline: true)
    Button("Save", on_click: fn() {
      match Files.write("note.txt", note) {
        Ok(_) => { result = "Saved" }
        Err(problem) => { result = problem.message }
      }
    })
    Status(result)
  }
}

try ui.run("Note", view { Note() })
```

Only **Save** writes the file. A new build reads `result` without a second write.
