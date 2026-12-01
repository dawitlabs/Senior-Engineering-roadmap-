# Month 8, week 3, day 2 — Evaluation

## Today's objective
Create a minimal experiment using AST visitor, environment chain; predict output before execution.

## Technical foundation
Environments map names to values; lexical scope follows declaration context.

This is the week's central mental model. Distinguish the abstraction from its implementation and identify the assumptions under which the statement holds. Do not assume that a successful demonstration establishes correctness for every input.

## Required reading and tools
AST visitor, environment chain. Read the matching chapter from the monthly resources before implementing.

Consult the [monthly resources](../../../resources/README.md) and [learning library](../../../../resources/LEARNING-LIBRARY.md). Record the exact section, tool version and source revision used.

## Three-hour session
- 36 minutes: read and explain the relevant concept.
- 27 minutes: inspect documentation or source code and identify an invariant.
- 72 minutes: Create a minimal experiment using AST visitor, environment chain; predict output before execution.
- 27 minutes: test, debug or measure the result.
- 18 minutes: recall without notes and record evidence.

## Practical procedure
Design a minimal experiment with a control case and one changed variable. Record the exact command or program, version, input and predicted output. Repeat with a boundary case and explain discrepancies.

### Weekly implementation context
Implement variables, blocks and functions.

### Verification requirements
Test shadowing, undefined names, recursion limits and type errors.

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
