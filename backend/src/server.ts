import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { initDb, pool } from "./db.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { authRouter } from "./routes/authRoutes.js";
import { healthRouter } from "./routes/healthRoutes.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: env.frontendOrigin, methods: ["GET", "POST"] }));
app.use(express.json({ limit: "10kb" }));

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);

app.use(notFound);
app.use(errorHandler);

async function main() {
  try {
    await initDb();
    console.log("[db] Connected. Users table is ready.");
  } catch (err) {
    console.error("[db] Could not connect or initialise the database:", (err as Error).message);
    console.error("[db] Check DATABASE_URL in backend/.env.");
    process.exit(1);
  }

  const server = app.listen(env.port, () => {
    console.log(`[api] Listening on http://localhost:${env.port}`);
  });

  const shutdown = () => {
    server.close(() => pool.end().finally(() => process.exit(0)));
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

void main();
