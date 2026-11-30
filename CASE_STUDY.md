# ResilienceGuard case study

**Question.** When a dependency fails, how much work does a retry add and under what modeled conditions does it reduce the blast radius?

**Approach.** I built a Java 21 and Spring Boot application with a PostgreSQL-backed console. Reverse breadth-first search identifies affected dependents. Immutable topology versions and fixed seeds let both policies consume the same workload. Workspace roles and resource checks enforce isolation. Admission limits and a durable idempotency key constrain concurrent work and prevent duplicate history rows.

**Finding.** The three-service fixture reduced modeled impact from 7 to 4 impacted node-trials with six additional attempts. At 500 nodes, 2,000 edges, 10,000 trials and zero recovery, retry-once added 10,000 attempts and left the same 5,000,000 impacted node-trials as baseline. The associated 132.33 ms p95 measured a paired in-process comparison. Across 24 cases and 864 measured comparisons, an independent run reproduced every modeled outcome.

**Verification.** Hosted GitHub Actions passed 14 tests with zero skips. Axe reported zero findings across nine browser states. Docker rebuilds matched and both image scans reported zero high or critical findings. The local and hosted recovery drills verified data integrity and replay with zero missing fixture rows. End-to-end recovery took 44.29 seconds locally and 5.876 seconds in CI.

**Trade-off.** The fixed model makes results comparable and easy to replay. Real workloads add network delays, capacity constraints, correlated failures, and retries across hops. Production SLO attainment, operational-scale recovery, live identity-provider integration and screen-reader coverage remain unverified.

[Portfolio overview](README.md) · [Three-minute walkthrough](DEMO.md)
