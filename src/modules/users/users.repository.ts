import { eq } from "drizzle-orm";
import { db as defaultDb, type Database } from "@/db";
import { users } from "./users.schema";
import type {
  CreateUserInput,
  UpdateUserInput,
  UserRecord,
  UsersRepositoryPort,
} from "./users.types";

/**
 * Drizzle ORM repository encapsulating MySQL queries for the users table.
 */
export class UsersRepository implements UsersRepositoryPort {
  constructor(private readonly database: Database = defaultDb) {}

  async findAll(): Promise<UserRecord[]> {
    return this.database.select().from(users);
  }

  async findById(id: number): Promise<UserRecord | null> {
    const [record] = await this.database.select().from(users).where(eq(users.id, id)).limit(1);
    return record ?? null;
  }

  async findByEmail(email: string): Promise<UserRecord | null> {
    const [record] = await this.database
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return record ?? null;
  }

  async create(input: CreateUserInput): Promise<UserRecord> {
    const [result] = await this.database.insert(users).values(input).$returningId();
    const created = await this.findById(result.id);
    if (!created) {
      throw new Error("Failed to load newly created user");
    }
    return created;
  }

  async update(id: number, input: UpdateUserInput): Promise<UserRecord | null> {
    const existing = await this.findById(id);
    if (!existing) {
      return null;
    }

    await this.database.update(users).set(input).where(eq(users.id, id));
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) {
      return false;
    }

    await this.database.delete(users).where(eq(users.id, id));
    return true;
  }
}
