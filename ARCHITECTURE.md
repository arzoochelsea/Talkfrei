# Architecture

The existing browser UI calls POST /api/ask. The native Node HTTP adapter handles validation, quotas and routing; engine.mjs contains linguistic prompts and response checks. The injected gateway delegates generation to the Gemini adapter. The provider contract uses normalized messages and a discriminated result; Gemini-specific request and response structures remain inside its adapter. Strict TypeScript checks cover the provider boundary, not the entire application. GET /healthz checks process liveness, not model availability. GET /api/status preserves the existing configuration indicator. Logs contain request ID, method, status and elapsed time, not submitted text. Quotas remain process-local. No new runtime dependencies or paid services.

Runtime modules isolate per-server quotas and aggregate Prometheus-compatible counters/histograms. Optional local Compose monitoring is documented in docs/observability.md. Intent hints are conservative and do not override the conversational context. No claim of linguistic correctness is made by the classifier.

The offline evaluation runner measures curated coverage, schema validity and routing hints, not language accuracy. CI uploads its JSON output.
