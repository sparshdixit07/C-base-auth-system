import type { RequestHandler } from "express";
import { z } from "zod";
import { HttpError } from "../middleware/errorHandler.js";
import { createUser, EmailTakenError, verifyCredentials } from "../services/userService.js";

const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .min(1, "Email is required.")
  .max(254, "Email is too long.")
  .pipe(z.email("Enter a valid email address."));

export const registerSchema = z.object({
  name: z
    .string({ error: "Name is required." })
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email,
  password: z
    .string({ error: "Password is required." })
    .min(8, "Password must be at least 8 characters.")
    // bcrypt only uses the first 72 bytes, so longer input is rejected rather than silently truncated
    .refine((v) => Buffer.byteLength(v, "utf8") <= 72, "Password is too long (72 bytes max).")
    .regex(/[A-Za-z]/, "Password must include a letter.")
    .regex(/[0-9]/, "Password must include a number."),
});

export const loginSchema = z.object({
  email,
  password: z.string({ error: "Password is required." }).min(1, "Password is required."),
});

export const register: RequestHandler = async (req, res, next) => {
  try {
    const user = await createUser(req.body as z.infer<typeof registerSchema>);
    res.status(201).json({ user });
  } catch (err) {
    if (err instanceof EmailTakenError) {
      return next(
        new HttpError(409, "An account with this email already exists.", {
          email: "An account with this email already exists.",
        }),
      );
    }
    next(err);
  }
};

export const login: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body as z.infer<typeof loginSchema>;
    const user = await verifyCredentials(email, password);
    if (!user) throw new HttpError(401, "Invalid email or password.");
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};
