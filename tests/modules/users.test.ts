import { beforeEach, describe, expect, it } from "bun:test";
import { createApp } from "@/app";
import type { ApiErrorResponse, ApiResponse } from "@/core/types";
import { UsersService } from "@/modules/users/users.service";
import type { UserRecord } from "@/modules/users/users.types";
import { InMemoryUsersRepository } from "../setup";

describe("Users module (/users)", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    const repository = new InMemoryUsersRepository();
    const usersService = new UsersService(repository);
    app = createApp({
      health: { checkDb: async () => true },
      usersService,
    });
  });

  it("creates, lists, updates, and deletes a user", async () => {
    // Create
    const createRes = await app.handle(
      new Request("http://localhost/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Ahmad", email: "Ahmad@Example.com" }),
      }),
    );
    const createdBody = (await createRes.json()) as ApiResponse<UserRecord>;
    expect(createRes.status).toBe(201);
    expect(createdBody.success).toBe(true);
    expect(createdBody.data.email).toBe("ahmad@example.com");

    const userId = createdBody.data.id;

    // List
    const listRes = await app.handle(new Request("http://localhost/users"));
    const listBody = (await listRes.json()) as ApiResponse<UserRecord[]>;
    expect(listRes.status).toBe(200);
    expect(listBody.data).toHaveLength(1);

    // Get by id
    const getRes = await app.handle(new Request(`http://localhost/users/${userId}`));
    const getBody = (await getRes.json()) as ApiResponse<UserRecord>;
    expect(getRes.status).toBe(200);
    expect(getBody.data.name).toBe("Ahmad");

    // Update
    const updateRes = await app.handle(
      new Request(`http://localhost/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Ahmad Updated" }),
      }),
    );
    const updateBody = (await updateRes.json()) as ApiResponse<UserRecord>;
    expect(updateRes.status).toBe(200);
    expect(updateBody.data.name).toBe("Ahmad Updated");

    // Delete
    const deleteRes = await app.handle(
      new Request(`http://localhost/users/${userId}`, { method: "DELETE" }),
    );
    expect(deleteRes.status).toBe(200);

    // Confirm deleted
    const afterDeleteRes = await app.handle(new Request(`http://localhost/users/${userId}`));
    expect(afterDeleteRes.status).toBe(404);
  });

  it("returns 409 conflict on duplicate email", async () => {
    await app.handle(
      new Request("http://localhost/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "User One", email: "dup@example.com" }),
      }),
    );

    const dupRes = await app.handle(
      new Request("http://localhost/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "User Two", email: "dup@example.com" }),
      }),
    );
    const dupBody = (await dupRes.json()) as ApiErrorResponse;

    expect(dupRes.status).toBe(409);
    expect(dupBody.success).toBe(false);
    expect(dupBody.code).toBe("CONFLICT");
  });

  it("returns 422 validation error for invalid payload", async () => {
    const res = await app.handle(
      new Request("http://localhost/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "", email: "not-an-email" }),
      }),
    );
    const body = (await res.json()) as ApiErrorResponse;

    expect(res.status).toBe(422);
    expect(body.success).toBe(false);
    expect(body.code).toBe("VALIDATION_ERROR");
  });
});
