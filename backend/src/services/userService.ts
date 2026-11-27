
import bcrypt from "bcryptjs";
import { pool } from "../db.js";
import type { PublicUser, UserRow } from "../types/user.js";

const BCRYPT_ROUNDS = 12;

const DUMMY_HASH = bcrypt.hashSync(
  "not-a-real-password",
  BCRYPT_ROUNDS
);

export class EmailTakenError extends Error {}

function toPublic(row: UserRow): PublicUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at.toISOString(),
  };
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<PublicUser> {
  const passwordHash = await bcrypt.hash(
    input.password,
    BCRYPT_ROUNDS
  );

  try {
    const { rows } = await pool.query<UserRow>(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, password, created_at`,
      [input.name, input.email, passwordHash]
    );

    return toPublic(rows[0]!);
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      throw new EmailTakenError();
    }
    throw err;
  }
}

export async function verifyCredentials(
  email: string,
  password: string
): Promise<PublicUser | null> {
  const { rows } = await pool.query<UserRow & { password: string }>(
    `SELECT id, name, email, password, created_at
     FROM users
     WHERE email = $1`,
    [email]
  );

  const row = rows[0];

  const matches = await bcrypt.compare(
    password,
    row?.password ?? DUMMY_HASH
  );

  return row && matches ? toPublic(row) : null;
}
