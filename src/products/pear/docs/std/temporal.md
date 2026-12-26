---
title: std.temporal
description: Read the clock, wait, and convert a time to text.
keywords: [time, clock, now, sleep, monotonic, timestamp, unix, epoch, TimeError, wait, delay, duration]
---

```pear signature
import std.temporal as time
```

This module uses numbers. A time is the number of milliseconds since 1 January 1970, 00:00 UTC. To calculate with dates, use [`DateTime`](/std/datetime).

## Clock

```pear signature
fn now() -> Int fails TimeError
fn monotonic() -> Int fails TimeError
fn sleep(milliseconds: Nat) fails TimeError
```

| Function | Result |
| --- | --- |
| `now` | The current time |
| `monotonic` | A clock that never goes back. Use it to measure a duration. |
| `sleep` | Waits for this number of milliseconds |

```pear title="measure.pr"
import std.temporal as time

let before = try time.monotonic()
try time.sleep(20)
let duration = try time.monotonic() - before

print(duration >= 20)
```

```output
true
```

> [!NOTE]
> Do not use `now` to measure a duration. A person or a system can change that clock while the program operates.

## Convert

```pear signature
fn format(unix_milliseconds: Int) -> String fails TimeError
fn parse(timestamp: String) -> Int fails TimeError
fn parts(unix_milliseconds: Int) -> List[Int] fails TimeError
fn from_parts(year: Int, month: Int, day: Int, hour: Int, minute: Int, second: Int, millisecond: Int) -> Int fails TimeError
```

```pear title="convert.pr"
import std.temporal as time

print(try time.format(0))
print(try time.parse("1970-01-02T00:00:00.000Z"))
print(try time.parts(0))
```

```output
1970-01-01T00:00:00.000Z
86400000
[1970, 1, 1, 0, 0, 0, 0]
```

`parts` gives seven numbers: year, month, day, hour, minute, second, and millisecond.

## Limits

- All times are in UTC.
- The year must be 0 to 9999.
- `parse` accepts only the format `YYYY-MM-DDTHH:mm:ss.sssZ`.
