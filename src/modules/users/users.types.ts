import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import type { users } from "./users.schema";

export type UserRecord = InferSelectModel<typeof users>;
export type NewUserRecord = InferInsertModel<typeof users>;

export interface CreateUserInput {
  name: string;
  email: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
}

export interface UsersRepositoryPort {
  findAll(): Promise<UserRecord[]>;
  findById(id: number): Promise<UserRecord | null>;
  findByEmail(email: string): Promise<UserRecord | null>;
  create(input: CreateUserInput): Promise<UserRecord>;
  update(id: number, input: UpdateUserInput): Promise<UserRecord | null>;
  delete(id: number): Promise<boolean>;
}
