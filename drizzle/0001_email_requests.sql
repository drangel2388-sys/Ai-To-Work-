-- Prepared only. Not applied to preview. Approve retention and enable services first.
CREATE TABLE email_requests (
 id TEXT PRIMARY KEY NOT NULL,
 payload TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE email_request_tokens (
 token TEXT PRIMARY KEY NOT NULL,
 payload_hash TEXT NOT NULL REFERENCES email_requests(id),
 valid INTEGER NOT NULL CHECK (valid=1)
);
CREATE TABLE email_outbox (
 id TEXT PRIMARY KEY NOT NULL,
 request_id TEXT NOT NULL REFERENCES email_requests(id),
 kind TEXT NOT NULL CHECK(kind IN ('owner','customer')),
 message TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','sending','sent','failed')),
 provider_message_id TEXT,
 attempts INTEGER NOT NULL DEFAULT 0,
 next_attempt_at TEXT,
 lease_expires_at TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(request_id,kind)
);
