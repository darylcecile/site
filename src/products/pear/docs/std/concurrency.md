---
title: std.concurrency
description: Run a function in a thread, process a group of items, and use a lock.
keywords: [thread, lock, mutex, join, parallel, deadlock, pool, batch, batch_bytes, ConcurrencyError]
---

```pear signature
import std.concurrency as work
```

Use [`spawn` and `await`](/tasks) first. They are easier. Use this module when you want to give a function to a thread, or when you need a lock.

## Threads

```pear signature
fn thread[T](function: Callback[T]) -> Task[T] fails ConcurrencyError
fn join[T](task: Task[T]) -> T fails ConcurrencyError
```

```pear title="thread.pr"
import std.concurrency as work

fn weigh() -> Nat { 180 * 4 }

scope {
  let task = try work.thread(weigh)
  print(try work.join(task))
}
```

```output
720
```

- Call `thread` in a `scope`.
- The function must have no parameters. It must not fail, and it must not use an effect.
- You can join a task one time only.

## Worker pools

Use a pool to process groups of byte sequences. Each worker gets the bytes of one item and its position, from 0.

```pear title="sizes.pr"
import std.concurrency as work

fn size(item: Bytes, index: Nat) -> Nat { len(item) }

var pool = try work.pool(2)
let names = ["Anjou".bytes(), "Bosc".bytes()]
print(try work.batch(mut pool, names, size))
```

```output
[5, 4]
```

`batch` waits for all the workers. The results stay in input order. You can use the pool again.

| Function | Rule |
| --- | --- |
| `pool(workers)` | Use 1 to 64 workers on a native target. |
| `batch` | The function returns one `Nat` for each input. |
| `batch_bytes` | The function returns its own `Bytes`, not the borrowed input. |

The function cannot fail, use effects, read global variables, or capture data. Do not start tasks or make a pool in the function.

## Locks

```pear signature
fn lock() -> Lock fails ConcurrencyError
fn acquire(lock: Lock) fails ConcurrencyError
fn release(lock: Lock) fails ConcurrencyError
```

Only one task at a time can have a lock. A different task waits at `acquire` until the lock is free. Use a lock to keep a group of operations together.

```pear title="lock.pr"
import std.concurrency as work

let door = try work.lock()

try work.acquire(door)
print("Only one task at a time can be here")
try work.release(door)
```

```output
Only one task at a time can be here
```

> [!CAUTION]
> Two tasks that each wait for the lock of the other task stop forever. Pear does not find this problem. Always acquire the locks in the same sequence.

- The task that acquires a lock must release it.
- A task cannot acquire the same lock two times.
- Release the lock also when an operation fails.
- Threads and locks do not operate in WebAssembly.
