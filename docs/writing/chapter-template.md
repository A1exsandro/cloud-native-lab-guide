---
title: <Chapter title in sentence case>
description: <One sentence: what the reader builds in this chapter. Shown in search results.>
lab: v0.1.0 # cloud-native-lab release the steps were tested with (ADR-0003)
sidebar:
  order: 1 # position inside its sidebar group
---

<!--
Template for a HANDS-ON chapter. Concept pages (no commands) use only Goal, topic sections and Next:
see "Structure" in docs/writing/style-guide.md.
Copy this file to src/content/docs/<group>/<slug>.md (or .mdx if it uses components).
Delete every comment before you open the pull request.
Rules: docs/writing/style-guide.md. Decisions: docs/adr/.
-->

<!-- Opening: two or three sentences. What the reader has after this chapter, and why it matters. -->

## Goal

<!-- What works at the end, as something the reader can check. -->

At the end of this chapter, you have …

## Why

<!--
The decision this chapter is about: the problem, the options, the choice and its cost.
Keep it short and link the ADR for the full reasoning:
[ADR-0011](https://github.com/A1exsandro/cloud-native-lab/blob/v0.1.0/docs/adr/0011-kubernetes-distribution-strategy.md)
-->

| Option | Good | Bad |
| ------ | ---- | --- |
| …      | …    | …   |

We use … because …

## Prerequisites

<!-- Earlier chapters, tools with versions, and the placeholders the reader must replace. -->

- Chapter: [<previous chapter>](/<group>/<slug>/)
- Tools: `<tool>` <version> or newer

| Placeholder     | Replace with       | Example       |
| --------------- | ------------------ | ------------- |
| `<your-domain>` | Your public domain | `example.com` |

## Steps

<!--
Numbered steps. Each step: one sentence of why, the command, the expected output.
One command per code block, with a language. Long files: link the lab file at the tag instead of copying it.
-->

### 1. <Action in imperative form>

<Why this step is needed, in one sentence.>

```bash
<command>
```

Expected output:

```text
<output>
```

## Verify

<!-- How the reader proves that the goal is reached, with expected output. -->

```bash
<command>
```

## Common errors

<!-- Real errors met while writing or running the chapter. Message → cause → fix. -->

### `<exact error message>`

**Cause:** …

**Fix:** …

## Cost

<!-- What this chapter adds to the bill, in numbers, and how to keep it at zero. Write "No cost" if true. -->

## Next

<!-- One sentence and a link to the next chapter. -->
