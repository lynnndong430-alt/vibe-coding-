import type {
  CreateUserInput,
  UpdateUserInput,
  UserRecord,
  UsersRepositoryPort,
} from "@/modules/users/users.types";

process.env.NODE_ENV = "test";

/**
 * In-memory repository implementation for testing service and route layers
 * without requiring a live MySQL instance.
 */
export class InMemoryUsersRepository implements UsersRepositoryPort {
  private nextId = 1;
  private records: UserRecord[] = [];

  async findAll(): Promise<UserRecord[]> {
    return [...this.records];
  }

  async findById(id: number): Promise<UserRecord | null> {
    return this.records.find((u) => u.id === id) ?? null;
  }

  async findByEmail(email: string): Promise<UserRecord | null> {
    return this.records.find((u) => u.email === email) ?? null;
  }

  async create(input: CreateUserInput): Promise<UserRecord> {
    const now = new Date();
    const record: UserRecord = {
      id: this.nextId++,
      name: input.name,
      email: input.email,
      createdAt: now,
      updatedAt: now,
    };
    this.records.push(record);
    return record;
  }

  async update(id: number, input: UpdateUserInput): Promise<UserRecord | null> {
    const index = this.records.findIndex((u) => u.id === id);
    if (index === -1) return null;

    const current = this.records[index];
    const updated: UserRecord = {
      ...current,
      ...input,
      updatedAt: new Date(),
    };
    this.records[index] = updated;
    return updated;
  }

  async delete(id: number): Promise<boolean> {
    const before = this.records.length;
    this.records = this.records.filter((u) => u.id !== id);
    return this.records.length < before;
  }
}
