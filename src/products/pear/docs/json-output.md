---
title: JSON output
description: The fields of the result when you use --json.
keywords: [json, machine readable, CI, automation, diagnostics, proofs, range, edit, schema]
---

Add `--json` to get one JSON object. Use it when a different program reads the result.

```sh
pear check main.pr --json
```

## Main fields

| Field | Contents |
| --- | --- |
| `ok` | `true` if the command was successful |
| `exit_code` | The [exit code](/commands#exit-codes) |
| `files` | Each file, with `file` and `ok` |
| `diagnostics` | The mistakes |
| `proofs` | The result of each model |
| `stdout`, `stderr` | The output of your program |
| `execution` | Data about the run, or `null` |
| `artifact` | Data about the new file, or `null` |
| `expansions` | The new functions. Only `pear expand` gives this field. |
| `tests` | The test results. Only `pear test` gives this field. |
| `reused`, `repeated` | The checks that Pear loaded, and the checks that it did again |

## Diagnostics

```pear title="score.pr"
type Score = Nat{ 0 <= self <= 100 }

let score: Score = 120
```

```error
P104  score.pr:3:20
let score: Score = 120
                   ^^^
Expected __main__.Score. Found Nat.
Rule: score.pr:1.
Replace with:
match Score.check(120) { Ok(value) => value, Err(reason) => { /* handle refinement failure */ } }
```

```sh run
pear check score.pr --json | python3 -c "import json, sys; print(json.dumps(json.load(sys.stdin)['diagnostics'][0], indent=2))"
```

```output
{
  "code": "P104",
  "edit": "match Score.check(120) { Ok(value) => value, Err(reason) => { /* handle refinement failure */ } }",
  "file": "score.pr",
  "message": "Expected __main__.Score. Found Nat.",
  "notes": [
    "Rule: score.pr:1."
  ],
  "range": [
    3,
    20,
    3,
    23
  ],
  "review": true,
  "severity": "error"
}
```

| Field | Contents |
| --- | --- |
| `code` | The [diagnostic code](/diagnostics) |
| `message` | The description |
| `severity` | `error` or `warning` |
| `file` | The name of the file |
| `range` | First line, first column, last line, and last column |
| `notes` | More data. This field is not always there. |
| `edit` | The new text for the range. This field is not always there. |
| `review` | `true` if a person must examine the correction. This field comes with `edit`. |

Lines and columns start at 1. The last column is the column after the incorrect part.

## Proofs

Always read `proofs` also. A model that failed does not put a diagnostic in the list.

| Field | Contents |
| --- | --- |
| `name` | The name of the model |
| `status` | `proved`, `violation`, or `incomplete` |
| `states` | The number of states that Pear examined |
| `reachable` | The number of states for each step. The number 0 shows a step that never occurs. |
| `trace` | The steps to the problem |
| `reason` | A description of the result |
| `required` | `true` if the program cannot run without this proof |

## Execution

| Field | Contents |
| --- | --- |
| `exit_code` | The code that the program selected |
| `runtime_failed` | `true` if a fault or an error stopped the program |
| `startup_seconds` | The time to prepare the program |
| `execution_seconds` | The time that the program operated |
| `recording` | The path of the recording, or `null` |

## Tests

| Field | Contents |
| --- | --- |
| `total`, `passed`, `failed` | The number of tests |
| `results` | The result of each test |
