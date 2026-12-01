# Month 6: Storage engines

## Outcome
Build a persistent key-value engine. Explain design decisions, limitations and failure modes without AI assistance.

## Weekly curriculum
### Week 1: Disk pages, serialization, checksums, file I/O

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on Disk pages; record commands and observations.
- Day 3: Implement a small working component covering Disk pages, serialization, checksums, file I/O.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

### Week 2: B-trees, indexes, range scans

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on B-trees; record commands and observations.
- Day 3: Implement a small working component covering B-trees, indexes, range scans.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

### Week 3: WAL, fsync, crash recovery, transactions

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on WAL; record commands and observations.
- Day 3: Implement a small working component covering WAL, fsync, crash recovery, transactions.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

### Week 4: Compaction, LSM concepts, benchmarks, corruption tests

- Day 1: Read primary documentation; define each concept and predict behavior.
- Day 2: Run minimal experiments on Compaction; record commands and observations.
- Day 3: Implement a small working component covering Compaction, LSM concepts, benchmarks, corruption tests.
- Day 4: Test boundaries, invalid inputs and failure paths; debug one deliberate defect.
- Day 5: Read relevant upstream implementation; compare design and measure where meaningful.
- Day 6: Demonstrate the component, answer a closed-book quiz and write a retrospective.

## Capstone
Build a persistent key-value engine.

Acceptance: reproducible build/run instructions, automated tests for normal and edge cases, documented constraints, no fabricated measurements, and a live explanation of one failure and its fix. Use remaining calendar days for review and remediation.

## Reading
SQLite architecture documentation; PostgreSQL documentation.

## Assessment
Score 0–4 each: conceptual understanding, independent implementation, correctness/testing, debugging, and engineering judgment. Target at least 16/20 and no category below 3 before moving on. Record evidence in PROGRESS.md.
