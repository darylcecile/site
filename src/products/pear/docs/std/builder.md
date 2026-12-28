---
title: std.builder
description: Add text and bytes to one buffer. Read the result or move it out.
keywords: [builder, buffer, append, append_bytes, drain_bytes, join, concatenate, DataError]
---

Use a builder to join many parts. A loop with `+` copies the previous text each time. A builder adds each part to the same buffer.

```pear title="labels.pr"
import std.builder as builder
import std.data as data

var labels = builder.create()
for name in ["Bosc", "Anjou"] {
  builder.append(mut labels, name)
  builder.append_bytes(mut labels, "\n".bytes())
}

let batch = builder.drain_bytes(mut labels)
builder.append(mut labels, "Comice")
print(try data.text(batch))
print(try builder.to_text(labels))
```

```output
Bosc
Anjou

Comice
```

`drain_bytes` leaves the builder empty. The last `append` starts a new group. The first `print` adds a new line after the one in `batch`.

## Functions

```pear signature
fn create() -> Builder
fn append(mut builder: Builder, text: String)
fn append_bytes(mut builder: Builder, data: Bytes)
fn to_text(builder: Builder) -> String fails DataError
fn to_bytes(builder: Builder) -> Bytes
fn drain_bytes(mut builder: Builder) -> Bytes
```

| To | Use |
| --- | --- |
| Copy the contents as text | `to_text`. Incorrect UTF-8 gives `DataError`. |
| Copy the contents as bytes | `to_bytes`. The builder keeps the contents. |
| Transfer the bytes without a copy | `drain_bytes`. You can use the builder again. |

A builder has one owner. To write the result to a file, use [std.stream](/std/stream).
