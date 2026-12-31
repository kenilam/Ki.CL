const QUERY = `WITH visits AS (
  SELECT
    jsonPayload.analytics.path,
    jsonPayload.analytics.session,
    SUM(IF(jsonPayload.analytics.type = 'duration',
      jsonPayload.analytics.value, 0)) / 1000 AS seconds,
    MAX(IF(jsonPayload.analytics.type = 'scroll',
      jsonPayload.analytics.value, 0)) AS depth
  FROM analytics.run_googleapis_com_stdout
  WHERE timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
    AND jsonPayload.analytics.session IS NOT NULL
  GROUP BY path, session
)
SELECT
  path,
  COUNT(*) AS visits,
  ROUND(AVG(seconds)) AS seconds,
  ROUND(AVG(depth)) AS depth
FROM visits
GROUP BY path
ORDER BY visits DESC`;

export { QUERY };
