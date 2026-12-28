---
title: std.env
description: Read a setting from the environment of the program.
keywords: [environment variable, configuration, setting, Secret, EnvError, names, get]
---

`env.get` gives a [Secret](/std/secret), not a `String`. This example uses a public setting. It shows the label and the number of characters, not the value.

```pear module title="setting.pr"
import std.env as env

let site = try env.get("PEAR_SITE")
print(site)
print(len(site.use()))
```

```sh run
PEAR_SITE=York pear run setting.pr
```

```output
[env.PEAR_SITE]
4
```

## Functions

```pear signature
fn get(name: String) -> Secret fails EnvError
fn names() -> List[String]
```

`names()` gives the names in order, without the values. It omits names that are not valid UTF-8. Pear cannot change the environment.

## An absent variable and an empty value

```pear module title="check.pr"
import std.env as env

match env.get("PEAR_SITE") {
  Ok(site) => print(if site.use().is_empty() { "Empty" } else { "Set" })
  Err(problem) => print("Cannot read the setting")
}
```

```sh run
env -u PEAR_SITE pear run check.pr
PEAR_SITE="" pear run check.pr
```

```output
Cannot read the setting
Empty
```

`get` fails if the name is empty, contains `=` or a zero byte, or does not exist. It also fails for a value that is not valid UTF-8.
