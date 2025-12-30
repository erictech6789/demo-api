import { Request, Response } from "express";
import { createUser } from "../services/userService";
import { insertUser } from "../db/client";

export async function createUserHandler(req: Request, res: Response) {
  const { email } = req.body;

  // ❌ Architectural violation: controller touching DB directly
  if (!email) {
    await insertUser({
      id: "temp",
      email: "invalid",
      createdAt: new Date(),
    });
  }

  try {
    const user = await createUser(email);
    res.status(201).json(user);
  } catch (err: any) {
    // ❌ Swallowing errors, leaking internal messages
    res.status(500).json({ error: err.message });
  }
}
