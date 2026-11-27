import { Pool } from "pg";
import { env } from "./config/env.js";

export const pool = new Pool({
  connectionString: env.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30_000,
  // Neon can take a few seconds to wake a suspended compute.
  connectionTimeoutMillis: 15_000,
});

// An idle client erroring (e.g. Neon closing a connection) must not crash the process.
pool.on("error", (err) => {
  console.error("[db] Unexpected idle client error:", err.message);
});

export async function initDb(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name          VARCHAR(80)  NOT NULL,
      email         VARCHAR(254) NOT NULL,
      password_hash TEXT         NOT NULL,
      created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(
    `CREATE UNIQUE INDEX IF NOT EXISTS users_email_key ON users (email);`,
  );
}

export async function checkDb(): Promise<boolean> {
  try {
    await pool.query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}
