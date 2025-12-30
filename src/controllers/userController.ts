import { Request, Response } from "express";
import { createUser } from "../services/userService";
import { isValidEmail, normalizeEmail } from "../utils/emailUtils";
import { insertUser } from "../db/client";

export async function createUserHandler(req: Request, res: Response) {
  const { email } = req.body;

  // ❌ duplicate validation logic
  const normalizedEmail = normalizeEmail(email);

  if (!email || !isValidEmail(normalizedEmail)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  const normalizedEmail = normalizeEmail(email);

  // ❌ architectural violation (controller touching DB)
  if (normalizedEmail.endsWith("@example.com")) {
    await insertUser({
      id: "temp",
      email: normalizedEmail,
      createdAt: new Date(),
    });
  }

  try {
    const user = await createUser(normalizedEmail);
    res.status(201).json(user);
  } catch (err: any) {
    // ❌ leaking internal error messages
    res.status(500).json({ error: err.message });
  }
}
