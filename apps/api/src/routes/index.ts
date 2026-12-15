import { Router } from "express";
import { authRouter } from "./auth.js";
import { avatarsRouter } from "./avatars.js";
import { documentsRouter } from "./documents.js";
import { healthRouter } from "./health.js";
import { usersRouter } from "./users.js";

export const router = Router();

router.use("/", healthRouter);
router.use("/auth", authRouter);
router.use("/avatars", avatarsRouter);
router.use("/users", usersRouter);
router.use("/documents", documentsRouter);
