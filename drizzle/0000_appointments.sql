CREATE TABLE appointment_requests (
 id TEXT PRIMARY KEY NOT NULL,
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 city TEXT NOT NULL,
 preferred_date TEXT NOT NULL,
 preferred_time TEXT NOT NULL,
 goals TEXT NOT NULL,
 received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
