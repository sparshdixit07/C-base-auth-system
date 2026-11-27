/** Row shape in the `users` table. */
export interface UserRow {
  id: string;
  name: string;
  email: string;
  password: string;
  created_at: Date;
}

/** Safe, public user shape. Never contains the password hash. */
export interface PublicUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}
