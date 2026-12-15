import { Router } from "express";
import { academicRouter } from "./academic.js";
import { adminRouter } from "./admin.js";
import { authRouter } from "./auth.js";
import { avatarsRouter } from "./avatars.js";
import { documentsRouter } from "./documents.js";
import { filesRouter } from "./files.js";
import { healthRouter } from "./health.js";
import { notificationsRouter } from "./notifications.js";
import { moderationRouter, reportsRouter } from "./reports.js";
import { settingsRouter } from "./settings.js";
import { supportRouter } from "./support.js";
import { usersRouter } from "./users.js";

export const router = Router();

router.use("/", healthRouter);
router.use("/auth", authRouter);
router.use("/avatars", avatarsRouter);
router.use("/users", usersRouter);
router.use("/documents", documentsRouter);
router.use("/academic", academicRouter);
router.use("/settings", settingsRouter);
router.use("/files", filesRouter);
router.use("/reports", reportsRouter);
router.use("/moderation", moderationRouter);
router.use("/notifications", notificationsRouter);
router.use("/support", supportRouter);
router.use("/admin", adminRouter);
