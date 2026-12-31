const LINE = `{
  "severity": "INFO",
  "message": "analytics pageview",
  "analytics": {
    "type": "pageview",
    "path": "/workshop",
    "referrer": "/",
    "region": "GB",
    "city": "Leeds",
    "session": "3f9a1c0b7d2e4865"
  }
}`;

const SINK = `gcloud logging sinks create kicl-analytics \\
  bigquery.googleapis.com/projects/<project>/datasets/analytics \\
  --use-partitioned-tables \\
  --log-filter='resource.type="cloud_run_revision"
    AND jsonPayload.analytics.type:*'`;

export { LINE, SINK };
