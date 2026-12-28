---
title: Pear for AI agents
description: How an agent can read this guide, write Pear, and make sure that the program is correct.
keywords: [AI, LLM, llms.txt, markdown, copilot, claude, cursor, automation, agent]
---

An AI agent can write Pear and then use the compiler to find its mistakes. This page tells you how to give this guide to an agent.

## Read this guide as markdown

Add `.md` to the address of a page to get plain markdown.

| Address | Contents |
| --- | --- |
| `/ownership.md` | One page. This operates for all pages. |
| `/index.md` | The home page |
| `/llms.txt` | A list of all pages with a short description of each page |
| `/llms-full.txt` | All pages in one file |

```sh
curl https://pear.darylcecile.net/ownership.md
```

Start with `/llms.txt`. Then get only the pages that are necessary for the task.

## Give your agent these instructions

You can put this text in the instruction file of your project, such as `AGENTS.md`.

```md title="AGENTS.md"
Pear files end with `.pr`. Read https://pear.darylcecile.net/llms.txt
before you write Pear. Get the page for each feature that you use.

After each change:
1. Run `pear fmt FILE`.
2. Run `pear check FILE --json` and correct each diagnostic.
3. Run `pear test` if the project has tests.

Do not write `Err(_) => {}` only to make an error go away.
Do not remove a model or a rule to make a check pass.
```

## Use JSON output

All commands that check a program accept `--json`. The output is one JSON object. Each diagnostic has a code, a range, and frequently a correction.

```pear title="total.pr"
fn total(count: Nat) -> Nat { count * 30 }
print(total("four"))
```

```error
P101  total.pr:2:13
print(total("four"))
            ^^^^^^
Expected Nat. Found String.
```

```sh run
pear check total.pr --json | python3 -c "import json, sys; print(json.dumps(json.load(sys.stdin)['diagnostics'][0], indent=2))"
```

```output
{
  "code": "P101",
  "file": "total.pr",
  "message": "Expected Nat. Found String.",
  "range": [
    2,
    13,
    2,
    19
  ],
  "severity": "error"
}
```

The page [JSON output](/json-output) describes each field.

## Examine a correction

If `review` is true, a person or an agent must examine the correction. Some corrections contain a comment in place of real code. Do not apply them without a change.

## Common mistakes of agents

| Mistake | Correct Pear |
| --- | --- |
| `items.push(value)` | [`data.append(mut items, value)`](/collections#add-and-remove-items) |
| A change to data while a view builds | [Change the data in an action](/ui/state) |
| `if` as the last line of a function, without `return` | [Select a value with `if`](/conditions#select-a-value-with-if) |
| `fn` in a function | [Functions without a name](/functions#functions-without-a-name) |
| `for key in map` | [Maps](/collections#maps) |
| A call that can fail, without `try` or `match` | [Errors](/errors#you-must-handle-the-error-to-use-the-value) |
| `null`, `None`, or `nil` | Use a [result](/errors) |
