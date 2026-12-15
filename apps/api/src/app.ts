import cors from "cors";
import express from "express";
import helmet from "helmet";
import { trustProxy, webOrigin } from "./config/env.js";
import { loadSession } from "./middleware/auth.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { maintenanceGuard } from "./middleware/maintenance.js";
import { originCheck } from "./middleware/origin-check.js";
import { router } from "./routes/index.js";

const app = express();

app.set("trust proxy", trustProxy);
app.disable("x-powered-by");

app.use(helmet());
app.use(cors({ origin: webOrigin, credentials: true }));
app.use(originCheck);
app.use(express.json({ limit: "100kb" }));
app.use(loadSession);
app.use(maintenanceGuard);

app.use("/", router);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
