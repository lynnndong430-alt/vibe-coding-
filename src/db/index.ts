import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { env } from "@/config/env";
import * as schema from "./schema";

export const pool = mysql.createPool({
  uri: env.DATABASE_URL,
  connectionLimit: env.DB_POOL_LIMIT,
});

export const db = drizzle(pool, { schema, mode: "default" });

export type Database = typeof db;

/** Verify live MySQL connectivity without throwing on transient outages. */
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await pool.query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}

/** Close the MySQL connection pool during graceful shutdown. */
export async function closeDatabaseConnection(): Promise<void> {
  await pool.end();
}
