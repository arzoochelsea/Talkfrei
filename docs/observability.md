# Optional local monitoring

For everyday development, `npm start` is sufficient. To inspect latency and errors locally, set a private `GRAFANA_ADMIN_PASSWORD` in your shell and run `docker compose up --build`. Open Grafana at http://localhost:3001 or Prometheus at http://localhost:9090. No cloud account is required.

The dashboard displays request rates, server errors, p95 response latency and scrape availability. Metrics reset on restart and do not contain user text or IP labels. Do not expose these services publicly. CI smoke-tests service startup; it does not establish production reliability or security.
