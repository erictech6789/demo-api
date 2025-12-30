import { Router } from "express";
import { createUserHandler } from "./controllers/userController.ts";

export const router = Router();

router.post("/users", createUserHandler);
