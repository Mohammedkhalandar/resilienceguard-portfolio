# ResilienceGuard

**Dependency failure simulation and reproducible retry-policy benchmarks.**

ResilienceGuard is a Java 21, Spring Boot and PostgreSQL engineering project for estimating blast radius and testing retry decisions on versioned dependency graphs. This read-only portfolio presents results from synthetic fixtures.

[Interactive demo](https://mohammedkhalandar.github.io/resilienceguard-portfolio/) · [Three-minute walkthrough](DEMO.md) · [Technical case study](CASE_STUDY.md) · [Console](#console) · [Evidence](#evidence)

## Architecture

```mermaid
flowchart LR
    Console["Browser console"] --> API["Spring Boot REST API"]
    API --> Auth["Token and workspace checks"]
    Auth --> Guard["Bounded workload and idempotency"]
    Guard --> Model["Seeded Java simulation"]
    Auth --> Store[("PostgreSQL graph versions and history")]
    Guard --> Store
    Model --> History["API history writer"] --> Store
```

The console requests a pinned topology version. A pure Java kernel runs both policies against the same seeded trials. PostgreSQL records the result under a workspace-scoped idempotency key.


## A replay request

```mermaid
sequenceDiagram
    participant Console
    participant API
    participant Database
    Console->>API: Workspace, pinned version, configuration and idempotency key
    API->>Database: Check membership and resolve the stored result
    Database-->>API: Matching result
    API-->>Console: Replay the result
```


## Console

![A selected database fault propagates one hop to the web service. The comparison shows 7 baseline versus 4 retry-once impacted node-trials.](docs/screenshots/console.png)

## Evidence

The three-service demo reduced modeled impact from 7 to 4 impacted node-trials with six extra attempts. At 500 nodes, 2,000 edges, 10,000 trials and zero modeled recovery, retry-once added 10,000 attempts and both policies ended at 5,000,000 impacted node-trials. Independent replay matched all 24 modeled benchmark cases.

![The measured maximum workload with zero recovery shows equal modeled impact under both policies and 10,000 retry attempts.](docs/screenshots/benchmark.png)

Hosted GitHub Actions passed 14 tests with zero skips. Axe reported zero findings across nine browser states. Both release images had zero high or critical findings in the final hosted scan. Isolated recovery completed in 44.29 seconds locally and 5.876 seconds in hosted CI with zero missing fixture rows.

Benchmark latency covers the paired Java kernel on the reference host. Production SLO attainment, operational-scale recovery, live identity-provider integration and screen-reader coverage remain unverified.
