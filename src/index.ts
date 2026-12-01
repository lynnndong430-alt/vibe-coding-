import { env } from "@/config/env";
import { closeDatabaseConnection } from "@/db";
import { app } from "./app";

const server = app.listen(env.PORT);

console.log(`${env.APP_NAME} running at http://localhost:${server.server?.port ?? env.PORT}`);

async function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  try {
    await server.stop();
    await closeDatabaseConnection();
    process.exit(0);
  } catch (error) {
    console.error("Error during shutdown:", error);
    process.exit(1);
  }
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
