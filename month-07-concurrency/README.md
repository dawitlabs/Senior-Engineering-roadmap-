# Month 7: Concurrency and performance

## Outcome
Build a concurrent HTTP server. Explain design decisions, limitations and failure modes without AI assistance.

## Weekly curriculum
### Week 1: Threads, mutexes, condition variables, races

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on Threads; record commands and observations.
- Day 3: Implement a small working component covering Threads, mutexes, condition variables, races.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

### Week 2: Atomics, memory ordering, bounded queues

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on Atomics; record commands and observations.
- Day 3: Implement a small working component covering Atomics, memory ordering, bounded queues.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

### Week 3: CPU caches, locality, profiling, SIMD concepts

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on CPU caches; record commands and observations.
- Day 3: Implement a small working component covering CPU caches, locality, profiling, SIMD concepts.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

### Week 4: Thread pools, backpressure, load tests, shutdown

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on Thread pools; record commands and observations.
- Day 3: Implement a small working component covering Thread pools, backpressure, load tests, shutdown.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

## Capstone
Build a concurrent HTTP server.

Acceptance: reproducible build/run instructions, automated tests for normal and edge cases, documented constraints, no fabricated measurements, and a live explanation of one failure and its fix. Use remaining calendar days for review and remediation.

## Reading
OSTEP concurrency; perf and sanitizer manuals.

## Assessment
Score 0–4 each: conceptual understanding, independent implementation, correctness/testing, debugging, and engineering judgment. Target at least 16/20 and no category below 3 before moving on. Record evidence in PROGRESS.md.
