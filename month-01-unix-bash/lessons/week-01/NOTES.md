# Weekly notes — 1 — Streams and descriptors

## Core concept
A descriptor is a process-local integer referencing an open file description; pipes carry bytes, not records.

## Reading
printf, read, /proc/$$/fd, redirection. Read the matching chapter from the monthly resources before implementing.

## Study record
### Day 1
Assignment: Explain the mental model in your own words and identify two assumptions.

- Prediction:
- Actual observation:
- Evidence or commit:
- Misconception corrected:
- Remaining question:

### Day 2
Assignment: Create a minimal experiment using printf, read, /proc/$$/fd, redirection; predict output before execution.

- Prediction:
- Actual observation:
- Evidence or commit:
- Misconception corrected:
- Remaining question:

### Day 3
Assignment: Capture stdout and stderr independently; compare 2>&1 >file with >file 2>&1.

- Prediction:
- Actual observation:
- Evidence or commit:
- Misconception corrected:
- Remaining question:

### Day 4
Assignment: Explain descriptor duplication and EOF; test empty input and failed producer.

- Prediction:
- Actual observation:
- Evidence or commit:
- Misconception corrected:
- Remaining question:

### Day 5
Assignment: Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.

- Prediction:
- Actual observation:
- Evidence or commit:
- Misconception corrected:
- Remaining question:

### Day 6
Assignment: Rebuild the core component without AI, demonstrate tests and explain one failure.

- Prediction:
- Actual observation:
- Evidence or commit:
- Misconception corrected:
- Remaining question:

## Retrospective
Explain the week's concept from memory, identify a failed assumption, compare two designs, and schedule a repeat exercise. Leave actual observations blank until measured.
