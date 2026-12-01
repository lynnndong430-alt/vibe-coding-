import { mysqlTable, serial, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Users table definition managed by Drizzle ORM (MySQL).
 */
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});
