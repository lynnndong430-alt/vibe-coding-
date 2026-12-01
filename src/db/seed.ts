import { closeDatabaseConnection, db } from "./index";
import { users } from "./schema";

async function seed() {
  console.log("Seeding database...");

  await db
    .insert(users)
    .values([
      { name: "Alice", email: "alice@example.com" },
      { name: "Bob", email: "bob@example.com" },
    ])
    .onDuplicateKeyUpdate({ set: { name: "Alice" } });

  console.log("Database seed completed.");
}

seed()
  .catch((error) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabaseConnection();
  });
