---
title: Native adapters
description: Call a library that is in C.
keywords: [C, FFI, foreign function, shared library, native, .so, dylib, ABI, jq]
---

Pear cannot call a C function directly. You write a small C file between Pear and the library. This file is an adapter. It gets bytes from Pear and gives bytes back.

> [!WARNING]
> Use only adapters that you trust. Pear cannot find memory mistakes in C code. The adapter has all the permissions of your program.

## Write the adapter

Each adapter has one function: `pear_native_v1`. This adapter changes the small letters to capital letters.

```c title="shout.c"
#include "pear_native.h"
#include <ctype.h>
#include <stdlib.h>
#include <string.h>

int pear_native_v1(const char *operation, const uint8_t *input, size_t size,
                   PearNativeReply reply, void *context) {
    if (strcmp(operation, "shout") != 0) return 1;

    uint8_t *output = malloc(size + 1);
    if (output == NULL) return 2;
    for (size_t i = 0; i < size; i++) output[i] = (uint8_t)toupper(input[i]);

    reply(context, output, size);
    free(output);
    return 0;
}
```

The adapter must obey these rules:

- Examine `operation` and `input` before you use them.
- Call `reply` one time only, then return 0.
- Return a different number if there is a problem. Pear gives a `NativeError`.
- Do not keep a pointer to `input` after the function ends.
- Give 16 MiB at most to `reply`.

## Call the adapter

```pear norun title="shout.pr"
import std.native as native
import std.data as data

let reply = try native.call("SHOUT", "shout", "green pear".bytes())
print(try data.text(reply))
```

## Build and run

1. Find the directory that contains `pear_native.h`. In a Pear snapshot, it is `share/pear/runtime`.

2. Build the adapter. On macOS, write `-dynamiclib` as an alternative to `-shared`.

   ```sh
   cc -O2 -shared -fPIC -I share/pear/runtime shout.c -o shout.so
   ```

3. Tell Pear where the adapter is. Use the full path. The name of the variable is `PEAR_NATIVE_` and the name that you used in the call.

   ```sh
   PEAR_NATIVE_SHOUT="$PWD/shout.so" pear run shout.pr
   ```

A compiled program also reads this variable when it runs.

## Limits

- The name of a library has 1 to 63 characters: capital letters, digits, and underscores.
- Call an adapter only from the main task.
- Adapters operate on Linux and macOS. They do not operate in WebAssembly.
