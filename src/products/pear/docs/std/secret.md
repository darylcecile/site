---
title: std.secret
description: Keep private text in a Secret. Read the text only where you need it.
keywords: [Secret, private, redacted, password, log, create, use, P602]
---

`print` and `log` show a label for a `Secret`. They also use the label when the secret is in a list.

```pear title="label.pr"
import std.secret as secret

let sample = secret.create("example")
print(sample)
print([sample])
```

```output
[redacted]
[[redacted]]
```

## Read the value

```pear signature
fn create(value: String) -> Secret
fn Secret.use() -> String
```

`create` takes text. [std.env](/std/env) gives you a `Secret` directly. To compare two secrets, use `==`. You do not need to read the text first.

```pear title="compare.pr"
import std.secret as secret

let first = secret.create("sample")
let second = secret.create("sample")
print(first == second)
```

```output
true
```

> [!CAUTION]
> `use()` gives ordinary text. Pear no longer hides it. Do not print this text. A [recording](/replay) can contain it if you give it to an effect.

If you join a `Secret` to text with `+`, Pear adds the label and gives warning [P602](/diagnostics#p602).
