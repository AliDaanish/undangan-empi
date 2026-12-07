-- Jalankan sekali di Neon: SQL Editor
CREATE TABLE IF NOT EXISTS rsvps (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  status        TEXT NOT NULL CHECK (status IN ('hadir', 'tidak', 'ragu')),
  attendees     INT  NOT NULL DEFAULT 1,
  qr_token      TEXT NOT NULL UNIQUE,
  checked_in    BOOLEAN NOT NULL DEFAULT FALSE,
  checked_in_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wishes (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  message    TEXT NOT NULL,
  approved   BOOLEAN NOT NULL DEFAULT TRUE, -- set FALSE untuk menyembunyikan ucapan
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
