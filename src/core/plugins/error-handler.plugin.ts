import { Elysia } from "elysia";
import { AppError } from "../errors";
import { errorResponse } from "../utils";

/**
 * Global Elysia error handler normalizing AppError, validation, and unexpected errors.
 */
export const errorHandlerPlugin = new Elysia({ name: "core:error-handler" }).onError(
  { as: "global" },
  ({ code, error, set }) => {
    if (error instanceof AppError) {
      set.status = error.statusCode;
      return errorResponse(error.message, error.code, error.details);
    }

    if (code === "VALIDATION") {
      set.status = 422;
      return errorResponse("Validation failed", "VALIDATION_ERROR", error.message);
    }

    if (code === "NOT_FOUND") {
      set.status = 404;
      return errorResponse("Endpoint not found", "NOT_FOUND");
    }

    set.status = 500;
    const message = error instanceof Error ? error.message : "Internal server error";
    return errorResponse(message, "INTERNAL_ERROR");
  },
);
