/**
 * Application environment configuration validated at startup.
 */
export interface EnvConfig {
  NODE_ENV: "development" | "test" | "production";
  PORT: number;
  APP_NAME: string;
  CORS_ORIGIN: string;
  DATABASE_URL: string;
  DB_POOL_LIMIT: number;
}

function parseNumber(value: string | undefined, fallback: number, name: string): number {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid environment variable ${name}: expected a positive number`);
  }
  return parsed;
}

function parseNodeEnv(value: string | undefined): EnvConfig["NODE_ENV"] {
  if (value === "production" || value === "test" || value === "development") {
    return value;
  }
  return "development";
}

export function loadEnv(): EnvConfig {
  return {
    NODE_ENV: parseNodeEnv(process.env.NODE_ENV),
    PORT: parseNumber(process.env.PORT, 3000, "PORT"),
    APP_NAME: process.env.APP_NAME ?? "elysia-drizzle-mysql-app",
    CORS_ORIGIN: process.env.CORS_ORIGIN ?? "*",
    DATABASE_URL: process.env.DATABASE_URL ?? "mysql://root:password@localhost:3306/app_db",
    DB_POOL_LIMIT: parseNumber(process.env.DB_POOL_LIMIT, 10, "DB_POOL_LIMIT"),
  };
}

export const env: EnvConfig = loadEnv();
