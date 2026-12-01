# Detailed technical lessons

## Week 1 — Frames

### Mental model
Network fields have specified byte order and lengths; never trust captured lengths.

### Tools and reading
Zig slices, PCAP, Wireshark. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using Zig slices, PCAP, Wireshark; predict output before execution.
3. Extend PacketLens with Ethernet and IPv4 parsing.
4. Test truncated headers, invalid IHL and unknown EtherTypes.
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

## Week 2 — Transport

### Mental model
TCP is an ordered byte stream, UDP preserves datagram boundaries.

### Tools and reading
socket, bind, connect, recv, ss. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using socket, bind, connect, recv, ss; predict output before execution.
3. Implement loopback TCP echo and UDP echo.
4. Test partial reads, disconnects, timeouts and oversized datagrams.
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

## Week 3 — Application protocols

### Mental model
HTTP framing is distinct from TCP segmentation; DNS has structured messages.

### Tools and reading
curl, dig, RFC 9110, RFC 1035. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using curl, dig, RFC 9110, RFC 1035; predict output before execution.
3. Implement a bounded HTTP request parser and DNS header decoder.
4. Test split headers, malformed lengths and unsupported features.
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

## Week 4 — Capture

### Mental model
Capture formats contain metadata and may use different endianness and link types.

### Tools and reading
offline PCAP, fuzz fixtures. Read the matching chapter from the monthly resources before implementing.

### Six-day sequence
1. Explain the mental model in your own words and identify two assumptions.
2. Create a minimal experiment using offline PCAP, fuzz fixtures; predict output before execution.
3. Build offline packet summaries and protocol counts.
4. Test malformed captures, unknown link types and bounded memory.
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
