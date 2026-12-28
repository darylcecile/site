---
title: Lists and row keys
description: Change one item in a list. Keep the correct state when a row moves.
keywords: [list, for, at, by, key, row, identity, mut, checkbox, remove, append, focus]
---

Use a `for` loop to make one row for each item. Give each item a key that stays the same when its position changes.

## Mark and remove items

```pear norun title="packing.pr"
import std.data as data
import std.ui as ui

class Item {
  var packed: Bool = false
  construct(id: Nat, name: String) {}
}

view Packing(mut items: List[Item]) {
  var message = ""
  Column(gap: 8) {
    for item at i in mut items by item.id {
      Row(gap: 8) {
        Checkbox(mut item.packed, label: item.name)
        Button("Remove", name: "Remove " + item.name, on_click: fn() {
          message = "Removed " + item.name
          data.remove(mut items, i)
        })
      }
    }
    Status(message)
  }
}

var items = [Item(10, "Pears"), Item(20, "Apples")]
try ui.run("Packing", view { Packing(mut items) })
```

Select **Apples**. Remove **Pears**. The first row now shows **Apples** with a check mark. The message shows `Removed Pears`.

| Part of the loop | Meaning |
| --- | --- |
| `item` | The item for this row |
| `at i` | Its current position, from 0 |
| `in mut items` | Permission to change a field of the item |
| `by item.id` | The key that identifies this row between builds |

The button text is **Remove** in both rows. The `name` gives a screen reader a different name for each button.

## Use a key, not a position

| Item | Position before | Position after | Key |
| --- | --- | --- | --- |
| Pears | 0 | Not in the list | 10 |
| Apples | 1 | 0 | 20 |

Use the position to remove the item. Use the key to keep the focus and saved view state with the item. Two rows with the same key stop the program.

Read `item.name` **before** you change the list. After `data.remove`, the same position can refer to a different item. Do not use `item` again in this action.

## Show only some rows

Use `if` to omit a widget. Do not leave an open layout block with `break`, `continue`, or `return`.

```pear module title="labels.pr"
view Labels(names: List[String]) {
  Column(gap: 4) {
    for name in names {
      if name != "" { Text(name) }
    }
  }
}
```

For a long list of equal-height rows, use [LazyColumn](/ui/performance#build-only-the-rows-in-view).
