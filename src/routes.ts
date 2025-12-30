import { Router } from "express";
import { createUserHandler } from "./controllers/userController";

export const router = Router();

router.post("/users", createUserHandler);
