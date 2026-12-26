---
title: Dates and times
description: Make a date, change it, and compare it with a different date.
keywords: [DateTime, date, time, calendar, ISO 8601, UTC, add days, timezone, now, timestamp]
---

You do not import these functions. All dates and times are in UTC, which is the standard time of the world.

```pear title="date.pr"
let day = try datetime_utc(2024, 2, 28)
let meeting = try (try day.add_days(1)).with_time(9, 30)

print(try meeting.to_string())
```

```output
2024-02-29T09:30:00.000Z
```

The year 2024 has a 29 February, and Pear knows this.

## Make a date

```pear signature
fn datetime(timestamp: String) -> DateTime fails TimeError
fn datetime_now() -> DateTime fails TimeError
fn datetime_utc(year: Int, month: Int, day: Int) -> DateTime fails TimeError
fn datetime_from_unix_milliseconds(value: Int) -> DateTime fails TimeError
```

`datetime` reads text in one format only: `YYYY-MM-DDTHH:mm:ss.sssZ`.

```pear title="parse.pr"
let harvest = try datetime("2025-09-14T08:15:00.000Z")

print(try harvest.day())
print(try harvest.hour())
```

```output
14
8
```

A date that does not exist is an error.

```pear title="wrong.pr"
match datetime_utc(2025, 2, 30) {
  Ok(_) => print("Correct")
  Err(problem) => print(problem.message)
}
```

```output
invalid UTC calendar components
```

## Read a part

```pear signature
fn year() -> Int fails TimeError
fn month() -> Int fails TimeError
fn day() -> Int fails TimeError
fn hour() -> Int fails TimeError
fn minute() -> Int fails TimeError
fn second() -> Int fails TimeError
fn millisecond() -> Int fails TimeError
fn to_string() -> String fails TimeError
fn to_unix_milliseconds() -> Int
```

## Change a date

Each function gives a new date. The first date does not change.

```pear signature
fn with_date(year: Int, month: Int, day: Int) -> DateTime fails TimeError
fn with_time(hour: Int, minute: Int, second: Int = 0, millisecond: Int = 0) -> DateTime fails TimeError
fn start_of_day() -> DateTime fails TimeError
fn add_days(amount: Int) -> DateTime fails TimeError
fn add_hours(amount: Int) -> DateTime fails TimeError
fn add_minutes(amount: Int) -> DateTime fails TimeError
fn add_seconds(amount: Int) -> DateTime fails TimeError
fn add_milliseconds(amount: Int) -> DateTime fails TimeError
```

Use a negative number to go back.

## Compare dates

```pear signature
fn is_before(other: DateTime) -> Bool fails TimeError
fn is_after(other: DateTime) -> Bool fails TimeError
fn same_day_as(other: DateTime) -> Bool fails TimeError
fn milliseconds_until(other: DateTime) -> Int fails TimeError
```

```pear title="compare.pr"
let first = try datetime_utc(2025, 9, 1)
let last = try datetime_utc(2025, 9, 15)

print(try first.is_before(last))

let milliseconds = try first.milliseconds_until(last)
print(milliseconds / 86400000)
```

```output
true
14
```

## Limits

- The year must be 0 to 9999.
- There are no local time zones. Convert a local time to UTC before you use it.
- There is no function to add a month, because months have different lengths.

For a number of milliseconds and for a pause, use [`std.temporal`](/std/temporal).
