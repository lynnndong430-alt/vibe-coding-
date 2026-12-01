import { Elysia, t } from "elysia";
import { successResponse } from "@/core/utils";
import { UsersService } from "./users.service";

const idParamsSchema = t.Object({
  id: t.Numeric({ minimum: 1 }),
});

const createUserBodySchema = t.Object({
  name: t.String({ minLength: 1, maxLength: 120 }),
  email: t.String({ format: "email", maxLength: 255 }),
});

const updateUserBodySchema = t.Object({
  name: t.Optional(t.String({ minLength: 1, maxLength: 120 })),
  email: t.Optional(t.String({ format: "email", maxLength: 255 })),
});

export function createUsersRoutes(service: UsersService = new UsersService()) {
  return new Elysia({ prefix: "/users" })
    .get("/", async () => {
      const users = await service.listUsers();
      return successResponse(users);
    })
    .get(
      "/:id",
      async ({ params }) => {
        const user = await service.getUserById(params.id);
        return successResponse(user);
      },
      { params: idParamsSchema },
    )
    .post(
      "/",
      async ({ body, set }) => {
        const created = await service.createUser(body);
        set.status = 201;
        return successResponse(created, "User created");
      },
      { body: createUserBodySchema },
    )
    .patch(
      "/:id",
      async ({ params, body }) => {
        const updated = await service.updateUser(params.id, body);
        return successResponse(updated, "User updated");
      },
      { params: idParamsSchema, body: updateUserBodySchema },
    )
    .delete(
      "/:id",
      async ({ params }) => {
        await service.deleteUser(params.id);
        return successResponse(null, "User deleted");
      },
      { params: idParamsSchema },
    );
}

export const usersRoutes = createUsersRoutes();
