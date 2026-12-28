---
title: std.json
description: Read JSON values, select fields, and change a document.
keywords: [JSON, parse, stringify, Value, Document, Cursor, select_field, replace_at, parser, feed, JsonError]
---

| Task | Use |
| --- | --- |
| Read or make ordinary values | `json.parse` and `json.stringify` |
| Keep the exact text of one field | `json.select_field` |
| Read many parts or change a value | `json.document` and a cursor |
| Read bytes in parts | `json.parser` |

## Read a value

```pear title="order.pr"
import std.json as json

let order = try json.parse("{\"fruit\":\"Bosc\",\"weights\":[180,220]}")
let fruit = try order.field("fruit")
let weights = try order.field("weights")
let first = try weights.item(0)
print(try fruit.as_string())
print(try first.as_int())
print(try json.stringify(order))
```

```output
Bosc
180
{"fruit":"Bosc","weights":[180,220]}
```

`field` and `item` copy the result. Keep the copy if you need it again. A missing field, an incorrect index, or an incorrect conversion gives `JsonError`.

| Method on `Value` | Result |
| --- | --- |
| `kind()` | `null`, `bool`, `int`, `float`, `string`, `list`, or `map` |
| `as_bool()`, `as_int()`, `as_float()`, `as_string()` | A Pear value of the specified type |
| `as_list()`, `as_map()` | A `List[Value]` or a `Map[String, Value]` |

## Make JSON

```pear title="make.pr"
import std.json as json

let items = json.from_list([json.from_string("Bosc"), json.null()])
let order = json.from_map({"items": items})
print(try json.stringify(order))
```

```output
{"items":["Bosc",null]}
```

Use `from_bool`, `from_int`, or `from_float` for other values. `from_float` can fail. JSON cannot contain infinity or `NaN`.

## Keep the original number

```pear title="price.pr"
import std.json as json

let text = "{\"price\":2.50,\"count\":3}"
print(try json.select_field(text, "price"))
```

```output
2.50
```

`select_field` checks all the text and returns the JSON for one field. A string keeps its quotation marks. The default rules reject duplicate keys, extra text, and more than 128 levels.

## Change a document

A cursor identifies a location in one document. It does not keep the document alive.

```pear title="edit.pr"
import std.json as json

var order = try json.document("{\"count\":3}")
let root = json.root(order)
let count = try json.field_at(order, root, "count")
print(try json.int_at(order, count))
try json.replace_at(mut order, count, "4")
let updated = json.root(order)
print(try json.emit_at(order, updated))
```

```output
3
{"count":4}
```

After a successful change, get a new root. **All old cursors are invalid.** If the change fails, the document and its cursors stay valid.

| Function | Use |
| --- | --- |
| `field_at`, `item_at`, `next_at` | Get a cursor for a field, an item, or the next item at the same level. |
| `kind_at` | Read the kind. Both integers and decimal numbers have the kind `number`. |
| `emit_at`, `number_text_at` | Read the original JSON or the exact digits of a number. |
| `bool_at`, `int_at`, `float_at`, `string_at` | Convert the item to a Pear value. |

Use `document_with(text, depth: 8, duplicates: "last")` to change the rules. The depth is 1 to 128. The choices for duplicate keys are `"reject"`, `"first"`, and `"last"`.

## Read bytes in parts

```pear title="parts.pr"
import std.json as json

var parser = json.parser()
print(try json.feed(mut parser, "[1,".bytes(), false))
print(json.parser_status(parser))
print(try json.feed(mut parser, "2]".bytes(), true))
print(json.parser_status(parser))
let doc = try json.finish(mut parser)
print(try json.emit_at(doc, json.root(doc)))
```

```output
3
need_more
2
ready
[1,2]
```

`feed` returns the number of bytes it used. Give unused bytes to a new parser for the next value. Set the last argument to `true` at the end of the input.

`finish` transfers the complete document when the status is `ready`. The parser keeps the whole value in memory. Use `parser_with` for the same options as `document_with`.
