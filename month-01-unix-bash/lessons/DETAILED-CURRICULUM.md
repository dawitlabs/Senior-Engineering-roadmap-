# Detailed technical lessons

## Week 1 — Streams and descriptors

### Mental model
A descriptor is a process-local integer referencing an open file description; pipes carry bytes, not records.

### Tools and reading
printf, read, /proc/$$/fd, redirection. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using printf, read, /proc/$$/fd, redirection; predict output before execution.
3. Capture stdout and stderr independently; compare 2>&1 >file with >file 2>&1.
4. Explain descriptor duplication and EOF; test empty input and failed producer.
5. Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
6. Rebuild the core component without AI, demonstrate tests and explain one failure.

### Deliverables
Source code, reproducible commands, actual test output, a short design note, one minimized bug and its fix. Record time spent and unresolved questions.

### Oral examination
- Explain the mental model and give a counterexample to a common misconception.
- What invariants must the implementation preserve?
- What happens on invalid input or resource exhaustion?
- How would you prove your fix works?
- Which tradeoff would change at ten times the workload?

### Completion gate
All required tests pass; learner can explain the implementation without AI. Record evidence, not assumed completion.

## Week 2 — Expansion and quoting

### Mental model
Shell expansion precedes command execution; unquoted expansion can split words and expand globs.

### Tools and reading
printf '%q', arrays, set --, read -r. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using printf '%q', arrays, set --, read -r; predict output before execution.
3. Write a CLI accepting arbitrary filenames and options without eval.
4. Test spaces, newlines, glob characters, empty arguments and --.
5. Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
6. Rebuild the core component without AI, demonstrate tests and explain one failure.

### Deliverables
Source code, reproducible commands, actual test output, a short design note, one minimized bug and its fix. Record time spent and unresolved questions.

### Oral examination
- Explain the mental model and give a counterexample to a common misconception.
- What invariants must the implementation preserve?
- What happens on invalid input or resource exhaustion?
- How would you prove your fix works?
- Which tradeoff would change at ten times the workload?

### Completion gate
All required tests pass; learner can explain the implementation without AI. Record evidence, not assumed completion.

## Week 3 — Processes and signals

### Mental model
A child inherits descriptors and environment; exit status and signals are distinct mechanisms.

### Tools and reading
jobs, wait, trap, ps, strace. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using jobs, wait, trap, ps, strace; predict output before execution.
3. Write a supervisor for disposable child processes with cleanup on interruption.
4. Test normal exit, SIGTERM, failed launch and no orphaned children.
5. Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
6. Rebuild the core component without AI, demonstrate tests and explain one failure.

### Deliverables
Source code, reproducible commands, actual test output, a short design note, one minimized bug and its fix. Record time spent and unresolved questions.

### Oral examination
- Explain the mental model and give a counterexample to a common misconception.
- What invariants must the implementation preserve?
- What happens on invalid input or resource exhaustion?
- How would you prove your fix works?
- Which tradeoff would change at ten times the workload?

### Completion gate
All required tests pass; learner can explain the implementation without AI. Record evidence, not assumed completion.

## Week 4 — Text and performance

### Mental model
Pipelines compose byte streams; external processes and buffering have costs.

### Tools and reading
awk, sort, uniq, time, hyperfine. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using awk, sort, uniq, time, hyperfine; predict output before execution.
3. Build a streaming log analyzer and a loopback-only HTTP experiment using a socket adapter.
4. Test malformed logs, bounded input, timeout and reproducible timings.
5. Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
6. Rebuild the core component without AI, demonstrate tests and explain one failure.

### Deliverables
Source code, reproducible commands, actual test output, a short design note, one minimized bug and its fix. Record time spent and unresolved questions.

### Oral examination
- Explain the mental model and give a counterexample to a common misconception.
- What invariants must the implementation preserve?
- What happens on invalid input or resource exhaustion?
- How would you prove your fix works?
- Which tradeoff would change at ten times the workload?

### Completion gate
All required tests pass; learner can explain the implementation without AI. Record evidence, not assumed completion.
