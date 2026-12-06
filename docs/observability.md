# Local observability

Run `docker compose up --build` with optional GEMINI_API_KEY exported in your shell. Open localhost:9090 and query `rate(talkfrei_http_requests_total[5m])` or `histogram_quantile(0.95, sum by (le) (rate(talkfrei_http_duration_ms_bucket[5m])))`. Units are milliseconds. Metrics are disabled by default outside Compose. Do not expose the metrics endpoint publicly; bind monitoring to a private network. No user text or IP labels are exported. Metrics reset on restart. Container execution and image availability have not been independently verified.
