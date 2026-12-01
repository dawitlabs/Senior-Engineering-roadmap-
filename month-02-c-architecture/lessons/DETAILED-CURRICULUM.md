# Detailed technical lessons

## Week 1 — Representation

### Mental model
Unsigned arithmetic wraps modulo 2^N; signed overflow in C is undefined.

### Tools and reading
stdint.h, sizeof, compiler warnings. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using stdint.h, sizeof, compiler warnings; predict output before execution.
3. Implement endian conversion and checked arithmetic.
4. Test zero, maximum values, overflow and known byte vectors.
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

## Week 2 — Memory

### Mental model
Pointers refer to objects with lifetime and alignment constraints; arrays are not pointers.

### Tools and reading
GDB, ASan, UBSan. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using GDB, ASan, UBSan; predict output before execution.
3. Implement a dynamic byte buffer with checked capacity growth.
4. Test allocation failure, zero size, overflow and use-after-free prevention.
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

## Week 3 — Machine code

### Mental model
Compilation translates source into object code; linking resolves symbols and relocations.

### Tools and reading
gcc -S, objdump, readelf, nm. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using gcc -S, objdump, readelf, nm; predict output before execution.
3. Compare optimized and unoptimized functions and link a two-file program.
4. Explain calling convention, stack frames and why optimization changes code.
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

## Week 4 — Allocation

### Mental model
An arena amortizes allocation by grouping lifetimes; alignment and capacity checks are mandatory.

### Tools and reading
malloc, alignof, sanitizer. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using malloc, alignof, sanitizer; predict output before execution.
3. Implement an arena allocator with reset and explicit failure.
4. Test alignment, exhaustion, reset and integer overflow.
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
