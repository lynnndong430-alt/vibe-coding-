import type { ApiErrorResponse, ApiResponse } from "../types";

/** Build a consistent success response envelope. */
export function successResponse<T>(data: T, message = "OK"): ApiResponse<T> {
  return {
    success: true,
    message,
    data,
  };
}

/** Build a consistent error response envelope. */
export function errorResponse(
  message: string,
  code = "INTERNAL_ERROR",
  details?: unknown,
): ApiErrorResponse {
  return details !== undefined
    ? { success: false, message, code, details }
    : { success: false, message, code };
}
