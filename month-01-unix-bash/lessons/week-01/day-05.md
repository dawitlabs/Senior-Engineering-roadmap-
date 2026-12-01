# Month 1, week 1, day 5 — Streams and descriptors

## Today's objective
Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.

## Technical foundation
A descriptor is a process-local integer referencing an open file description; pipes carry bytes, not records.

This is the week's central mental model. Distinguish the abstraction from its implementation and identify the assumptions under which the statement holds. Do not assume that a successful demonstration establishes correctness for every input.

## Required reading and tools
printf, read, /proc/$$/fd, redirection. Read the matching chapter from the monthly resources before implementing.

Consult the [monthly resources](../../../resources/README.md) and [learning library](../../../../resources/LEARNING-LIBRARY.md). Record the exact section, tool version and source revision used.

## Three-hour session
- 36 minutes: read and explain the relevant concept.
- 27 minutes: inspect documentation or source code and identify an invariant.
- 72 minutes: Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
- 27 minutes: test, debug or measure the result.
- 18 minutes: recall without notes and record evidence.

## Practical procedure
Choose one upstream function or documented mechanism. Trace inputs, state changes and outputs. Compare with your implementation. If measuring, use identical inputs, repeated runs and report variability.

### Weekly implementation context
Capture stdout and stderr independently; compare 2>&1 >file with >file 2>&1.

### Verification requirements
Explain descriptor duplication and EOF; test empty input and failed producer.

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
