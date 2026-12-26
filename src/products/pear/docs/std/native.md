---
title: std.native
description: Call an adapter that is in C.
keywords: [FFI, C, shared library, NativeError, foreign function]
---

```pear signature
import std.native as native
```

The guide [Native adapters](/native-adapters) shows how to write an adapter.

## Function

```pear signature
fn call(library: String, operation: String, input: Bytes) -> Bytes fails NativeError
```

| Parameter | Contents |
| --- | --- |
| `library` | The name of the adapter. Pear reads its path from the variable `PEAR_NATIVE_` and this name. |
| `operation` | The name of the operation. The adapter selects its meaning. |
| `input` | The bytes that you give to the adapter |

```pear norun title="call.pr"
import std.native as native
import std.data as data

let reply = try native.call("SHOUT", "shout", "green pear".bytes())
print(try data.text(reply))
```

The function gives a `NativeError` in these conditions:

- The environment variable is not set, or the path is not a full path.
- Pear cannot open the library.
- The adapter returns a number that is not 0.
- The adapter does not reply, or it replies more than one time.

> [!WARNING]
> An adapter has all the permissions of your program. Use only adapters that you trust.

## Limits

- The name has 1 to 63 characters: capital letters, digits, and underscores.
- A reply has 16 MiB at most.
- Use this module only in the main task, on Linux or macOS.
