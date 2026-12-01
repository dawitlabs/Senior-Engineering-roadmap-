# Month 1, week 2, day 1 — Expansion and quoting

## Today's objective
Explain the mental model in your own words and identify two assumptions.

## Technical foundation
Shell expansion precedes command execution; unquoted expansion can split words and expand globs.

This is the week's central mental model. Distinguish the abstraction from its implementation and identify the assumptions under which the statement holds. Do not assume that a successful demonstration establishes correctness for every input.

## Required reading and tools
printf '%q', arrays, set --, read -r. Read the matching chapter from the monthly resources before implementing.

Consult the [monthly resources](../../../resources/README.md) and [learning library](../../../../resources/LEARNING-LIBRARY.md). Record the exact section, tool version and source revision used.

## Three-hour session
- 36 minutes: read and explain the relevant concept.
- 27 minutes: inspect documentation or source code and identify an invariant.
- 72 minutes: Explain the mental model in your own words and identify two assumptions.
- 27 minutes: test, debug or measure the result.
- 18 minutes: recall without notes and record evidence.

## Practical procedure
Define the terms precisely. Draw a diagram showing the relevant state before and after an operation. Identify which properties are guaranteed and which depend on implementation. Find one counterexample to your initial intuition.

### Weekly implementation context
Write a CLI accepting arbitrary filenames and options without eval.

### Verification requirements
Test spaces, newlines, glob characters, empty arguments and --.

Use a disposable workspace and synthetic inputs. Avoid production data, privileged operations and destructive commands unless explicitly necessary and understood. Record expected versus observed results; do not invent output.

## Questions for active recall
1. Explain today's objective without repeating the documentation verbatim.
2. What state or invariant is central to the weekly mental model?
3. Give a concrete input that challenges your implementation or experiment.
4. Which observation would falsify your explanation?
5. What would you change if the workload or constraints changed?

## Deliverables
- A dated note with predictions, actual results and corrected misconceptions.
- Source or experiment commands, plus exact reproduction steps.
- Tests or observations covering a normal and a boundary case.
- A short explanation of one design tradeoff and one unresolved question.

## Completion gate
Demonstrate the objective independently and explain the evidence. If blocked, record the blocker and retry a smaller experiment before advancing.

## Personal notes (fill in after practice)
- Date and duration:
- Reading completed:
- Commands / commit:
- Expected result:
- Actual result:
- Mistake and correction:
- Next action:
