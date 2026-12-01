import { ConflictError, NotFoundError } from "@/core/errors";
import { UsersRepository } from "./users.repository";
import type {
  CreateUserInput,
  UpdateUserInput,
  UserRecord,
  UsersRepositoryPort,
} from "./users.types";

/**
 * Business logic layer for user management, independent of HTTP transport.
 */
export class UsersService {
  constructor(private readonly repository: UsersRepositoryPort = new UsersRepository()) {}

  async listUsers(): Promise<UserRecord[]> {
    return this.repository.findAll();
  }

  async getUserById(id: number): Promise<UserRecord> {
    const user = await this.repository.findById(id);
    if (!user) {
      throw new NotFoundError(`User with id ${id} not found`);
    }
    return user;
  }

  async createUser(input: CreateUserInput): Promise<UserRecord> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const existing = await this.repository.findByEmail(normalizedEmail);
    if (existing) {
      throw new ConflictError("Email is already registered");
    }

    return this.repository.create({
      name: input.name.trim(),
      email: normalizedEmail,
    });
  }

  async updateUser(id: number, input: UpdateUserInput): Promise<UserRecord> {
    const payload: UpdateUserInput = {};

    if (input.name !== undefined) {
      payload.name = input.name.trim();
    }

    if (input.email !== undefined) {
      const normalizedEmail = input.email.trim().toLowerCase();
      const existingByEmail = await this.repository.findByEmail(normalizedEmail);
      if (existingByEmail && existingByEmail.id !== id) {
        throw new ConflictError("Email is already registered");
      }
      payload.email = normalizedEmail;
    }

    const updated = await this.repository.update(id, payload);
    if (!updated) {
      throw new NotFoundError(`User with id ${id} not found`);
    }
    return updated;
  }

  async deleteUser(id: number): Promise<void> {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new NotFoundError(`User with id ${id} not found`);
    }
  }
}
