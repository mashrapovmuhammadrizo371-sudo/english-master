-- AI Agents Office: private Super Admin task history and audit trail.
CREATE TABLE IF NOT EXISTS ai_office_tasks (
  id TEXT PRIMARY KEY,
  actor_email TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  agent_name TEXT NOT NULL,
  task TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('running','completed','failed')),
  result_text TEXT NOT NULL DEFAULT '',
  error_text TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_ai_office_tasks_actor_created
  ON ai_office_tasks(actor_email, created_at);

CREATE TABLE IF NOT EXISTS ai_office_events (
  id TEXT PRIMARY KEY,
  task_id TEXT NOT NULL,
  actor_email TEXT NOT NULL,
  event_type TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ai_office_events_created
  ON ai_office_events(created_at);
