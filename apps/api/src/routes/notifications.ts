import { Router } from "express";
import type { ApiResponse, UnreadNotificationsCount } from "shared";
import { z } from "zod";
import { requireAuth, requireAuthContext } from "../middleware/auth.js";
import * as store from "../services/notifications-store.js";
import { HttpError } from "../utils/http-error.js";
import { pageQueryFields, parseIdParam } from "../utils/pagination.js";
import { parseBody } from "../utils/validation.js";

const listSchema = z.object(pageQueryFields(20));

/** `/notifications` : notifications du compte connecté. */
export const notificationsRouter = Router();

notificationsRouter.use(requireAuth);

notificationsRouter.get("/", async (req, res) => {
  const { page, pageSize } = parseBody(listSchema, req.query);
  const { user } = requireAuthContext(res);
  const { items, total } = await store.listNotifications(
    user.id,
    page,
    pageSize,
  );
  res.json({ ok: true, data: items, total, page, pageSize });
});

notificationsRouter.get("/unread-count", async (_req, res) => {
  const { user } = requireAuthContext(res);
  const body: ApiResponse<UnreadNotificationsCount> = {
    ok: true,
    data: { count: await store.countUnread(user.id) },
  };
  res.json(body);
});

notificationsRouter.post("/read-all", async (_req, res) => {
  const { user } = requireAuthContext(res);
  await store.markAllRead(user.id);
  res.status(204).end();
});

notificationsRouter.post("/:id/read", async (req, res) => {
  const { user } = requireAuthContext(res);
  const id = parseIdParam(req.params.id);

  if (id === null || !(await store.markRead(id, user.id))) {
    throw new HttpError(404, "NOT_FOUND", "Notification introuvable.");
  }

  res.status(204).end();
});
