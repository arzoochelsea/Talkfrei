# Architecture

## Design goals

Keep everyday communication fast, accessible and inexpensive. Prefer the smallest implementation that solves the task. Retain the browser interface and a single Node.js process; the Python engine is optional and fails open to the existing AI path.

```mermaid
flowchart TD
    UI[Browser] --> API[Node HTTP API]
    API --> Local[Curated expressions]
    API --> Router[Language task routing]
    Router --> Python[Optional Python analysis]
    Python --> Router
    Router --> Gateway[Typed provider contract]
    Gateway --> Gemini[Gemini adapter]
    Gateway --> Validation[Response validation]
    Validation --> UI
    API -. aggregate metrics .-> Monitoring[Optional local monitoring]
```

## Decisions

| Decision | Reason and trade-off |
| --- | --- |
| Native Node HTTP | Existing API is small; a framework migration would add risk without a demonstrated need. |
| Provider boundary with strict typing | Isolates external API formats; not a full TypeScript rewrite. |
| Python as an optional subprocess | Reuses the standard library for language experiments; startup overhead and limited concurrency remain. |
| Local knowledge retrieval | Provides relevant teaching context; the corpus is small and not independently validated. |
| Graph ranking as an experiment | Retained for reproducible comparisons, not assumed superior to simpler retrieval. |
| No database or Redis | Current browser history and process-local limits meet prototype requirements; not suitable for distributed quotas. |
| Local monitoring | Useful for diagnosing latency and failures; not a runtime requirement. |
| AWS staging example | Infrastructure learning and reproducible host configuration, not the current hosting architecture. |

The API uses bounded inputs, structured output validation and provider timeouts. Request logs contain method, status, duration and a generated request ID, not user text. The metrics endpoint is disabled by default. Quotas are process-local. Neither CI nor application startup provisions cloud resources.

## Known limitations

No independent linguistic accuracy study, no live model evaluation in CI, no AWS deployment and no full production security audit. See the [algorithm notes](docs/algorithms.md) for experimental scope.
