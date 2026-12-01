import { Elysia } from "elysia";
import { successResponse } from "@/core/utils";
import { checkDatabaseConnection } from "@/db";

export interface HealthDependencies {
  checkDb?: () => Promise<boolean>;
}

export function createHealthRoutes(deps: HealthDependencies = {}) {
  const checkDb = deps.checkDb ?? checkDatabaseConnection;

  return new Elysia({ prefix: "/health" }).get("/", async ({ set }) => {
    const dbConnected = await checkDb();
    if (!dbConnected) {
      set.status = 503;
    }

    return successResponse(
      {
        status: dbConnected ? "ok" : "degraded",
        uptime: process.uptime(),
        database: dbConnected ? "connected" : "disconnected",
      },
      dbConnected ? "Service is healthy" : "Database connection unavailable",
    );
  });
}

export const healthRoutes = createHealthRoutes();
