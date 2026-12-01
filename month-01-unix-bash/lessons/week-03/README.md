# Week 3 — Processes and signals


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



## Daily navigation
- [Day 1](day-01.md): Explain the mental model in your own words and identify two assumptions.
- [Day 2](day-02.md): Create a minimal experiment using jobs, wait, trap, ps, strace; predict output before execution.
- [Day 3](day-03.md): Write a supervisor for disposable child processes with cleanup on interruption.
- [Day 4](day-04.md): Test normal exit, SIGTERM, failed launch and no orphaned children.
- [Day 5](day-05.md): Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
- [Day 6](day-06.md): Rebuild the core component without AI, demonstrate tests and explain one failure.

## Weekly notes
See [notes](NOTES.md).