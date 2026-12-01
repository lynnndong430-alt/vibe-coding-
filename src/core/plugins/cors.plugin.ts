import { cors } from "@elysiajs/cors";
import { env } from "@/config/env";

export const corsPlugin = cors({
  origin: env.CORS_ORIGIN === "*" ? true : env.CORS_ORIGIN.split(",").map((s) => s.trim()),
});
