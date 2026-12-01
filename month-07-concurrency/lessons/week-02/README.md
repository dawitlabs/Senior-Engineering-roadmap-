# Week 2 — Atomics


### Mental model
Atomicity does not imply ordering of unrelated memory accesses.

### Tools and reading
C11 atomics, memory orders. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using C11 atomics, memory orders; predict output before execution.
3. Compare mutex counter with atomic counter; implement SPSC queue only after reasoning.
4. Test stress, wraparound and document happens-before relations.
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
- [Day 2](day-02.md): Create a minimal experiment using C11 atomics, memory orders; predict output before execution.
- [Day 3](day-03.md): Compare mutex counter with atomic counter; implement SPSC queue only after reasoning.
- [Day 4](day-04.md): Test stress, wraparound and document happens-before relations.
- [Day 5](day-05.md): Inspect the relevant upstream source or manual; record exact version and compare your design. Measure only equivalent workloads.
- [Day 6](day-06.md): Rebuild the core component without AI, demonstrate tests and explain one failure.

## Weekly notes
See [notes](NOTES.md).