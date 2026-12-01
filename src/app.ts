import { Elysia } from "elysia";
import { corsPlugin, errorHandlerPlugin } from "@/core/plugins";
import { createHealthRoutes, type HealthDependencies } from "@/modules/health/health.route";
import { createUsersRoutes } from "@/modules/users/users.route";
import { UsersService } from "@/modules/users/users.service";

export interface AppDependencies {
  health?: HealthDependencies;
  usersService?: UsersService;
}

/**
 * Assemble the Elysia application with global plugins and feature modules
 * without binding to a network port (imported directly by tests).
 */
export function createApp(deps: AppDependencies = {}) {
  return new Elysia()
    .use(corsPlugin)
    .use(errorHandlerPlugin)
    .use(createHealthRoutes(deps.health))
    .use(createUsersRoutes(deps.usersService));
}

export const app = createApp();
export type App = typeof app;
