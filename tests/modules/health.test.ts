import { describe, expect, it } from "bun:test";
import { createApp } from "@/app";
import type { ApiResponse } from "@/core/types";

interface HealthPayload {
  status: string;
  uptime: number;
  database: string;
}

describe("GET /health", () => {
  it("returns 200 ok when MySQL connection succeeds", async () => {
    const app = createApp({
      health: { checkDb: async () => true },
    });

    const response = await app.handle(new Request("http://localhost/health"));
    const body = (await response.json()) as ApiResponse<HealthPayload>;

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("ok");
    expect(body.data.database).toBe("connected");
  });

  it("returns 503 degraded when MySQL connection fails", async () => {
    const app = createApp({
      health: { checkDb: async () => false },
    });

    const response = await app.handle(new Request("http://localhost/health"));
    const body = (await response.json()) as ApiResponse<HealthPayload>;

    expect(response.status).toBe(503);
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("degraded");
    expect(body.data.database).toBe("disconnected");
  });
});
