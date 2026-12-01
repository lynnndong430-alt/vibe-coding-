import { Elysia } from "elysia";
import { UnauthorizedError } from "../errors";

/**
 * Reusable authentication guard template verifying a Bearer token header.
 */
export const authMiddleware = new Elysia({ name: "core:auth-middleware" }).derive(
  { as: "scoped" },
  ({ headers }) => {
    const authHeader = headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedError("Missing or invalid Authorization header");
    }

    const token = authHeader.slice("Bearer ".length).trim();
    if (!token) {
      throw new UnauthorizedError("Empty bearer token");
    }

    return { authToken: token };
  },
);
