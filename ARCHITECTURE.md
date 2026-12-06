# Architecture

The existing browser UI calls POST /api/ask. The native Node HTTP adapter handles validation, quotas and routing; engine.mjs contains linguistic prompts and response checks. The injected gateway delegates generation to the Gemini adapter. The provider currently returns a fetch-compatible response with Gemini-shaped payloads; full provider-neutral output normalization remains future work. GET /healthz checks process liveness, not model availability. GET /api/status preserves the existing configuration indicator. Logs contain request ID, method, status and elapsed time, not submitted text. Quotas remain process-local. No new runtime dependencies or paid services.

Runtime modules isolate per-server quotas and aggregate Prometheus-compatible counters/histograms. Optional local Compose monitoring is documented in docs/observability.md. Intent hints are conservative and do not override the conversational context. No claim of linguistic correctness is made by the classifier.
