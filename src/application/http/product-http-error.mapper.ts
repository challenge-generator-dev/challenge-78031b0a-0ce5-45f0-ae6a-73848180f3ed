// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { HttpErrorMapper } from "./http-error-mapper.port";
import type { HttpErrorResponse } from "./http-error-response";
import {
  InvalidProductError,
  ProductNotFoundError,
} from "../../domain/products/product.errors";
import { ProductRepositoryUnavailableError } from "../products/product-repository-unavailable.error";

interface ValidationDetail {
  field: string;
  message: string;
}

interface ErrorBody {
  code: string;
  message: string;
  details?: ValidationDetail[];
}

const VALIDATION_MESSAGE = "Los datos del producto no son válidos.";
const NOT_FOUND_MESSAGE = "Producto no encontrado.";
const UNAVAILABLE_MESSAGE =
  "El servicio de productos no está disponible temporalmente.";
const INTERNAL_MESSAGE =
  "Ocurrió un error interno. Inténtalo de nuevo más tarde.";

/**
 * Traduce errores de aplicación y dominio a un contrato HTTP estable.
 *
 * Los mensajes públicos no incluyen identificadores internos, causas, datos de
 * conexión ni stack traces. Los detalles de validación se reducen a campo y
 * mensaje para no devolver valores arbitrarios recibidos del exterior.
 */
export class ProductHttpErrorMapper implements HttpErrorMapper {
  toHttp(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): toHttp');
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function errorCodeOf(error: unknown): string {
  if (!isRecord(error) || typeof error.code !== "string") {
    return "";
  }

  return error.code.trim();
}

function errorNameOf(error: unknown): string {
  if (!isRecord(error) || typeof error.name !== "string") {
    return "";
  }

  return error.name;
}

function isValidationError(error: unknown): boolean {
  if (error instanceof InvalidProductError) {
    return true;
  }

  if (!isRecord(error)) {
    return false;
  }

  const code = errorCodeOf(error).toUpperCase();
  const name = errorNameOf(error);

  return (
    code.includes("VALIDATION") ||
    code.includes("INVALID_PRODUCT") ||
    name === "ProductValidationError" ||
    name === "InvalidProductDataError" ||
    Array.isArray(error.issues) ||
    Array.isArray(error.details)
  );
}

function isNotFoundError(error: unknown): boolean {
  if (error instanceof ProductNotFoundError) {
    return true;
  }

  if (!isRecord(error)) {
    return false;
  }

  const code = errorCodeOf(error).toUpperCase();
  return (
    code === "PRODUCT_NOT_FOUND" ||
    code === "PRODUCT_NOT_FOUND_ERROR" ||
    errorNameOf(error) === "ProductNotFoundError"
  );
}

function isUnavailableError(error: unknown): boolean {
  if (error instanceof ProductRepositoryUnavailableError) {
    return true;
  }

  if (!isRecord(error)) {
    return false;
  }

  const code = errorCodeOf(error).toUpperCase();
  return (
    code === "PRODUCT_REPOSITORY_UNAVAILABLE" ||
    errorNameOf(error) === "ProductRepositoryUnavailableError"
  );
}

function validationDetailsOf(error: unknown): ValidationDetail[] {
  const source = validationIssueSource(error);
  const details: ValidationDetail[] = [];

  for (const issue of source) {
    const detail = toValidationDetail(issue);
    if (detail !== null) {
      details.push(detail);
    }
  }

  return details;
}

function validationIssueSource(error: unknown): readonly unknown[] {
  if (error instanceof InvalidProductError) {
    return error.issues;
  }

  if (!isRecord(error)) {
    return [];
  }

  if (Array.isArray(error.issues)) {
    return error.issues;
  }

  if (Array.isArray(error.details)) {
    return error.details;
  }

  return [];
}

function toValidationDetail(issue: unknown): ValidationDetail | null {
  if (!isRecord(issue)) {
    return null;
  }

  const field =
    typeof issue.field === "string"
      ? issue.field
      : typeof issue.path === "string"
        ? issue.path
        : null;
  const message =
    typeof issue.message === "string" ? issue.message : null;

  if (field === null || message === null) {
    return null;
  }

  return { field, message };
}

function buildErrorResponse(
  status: number,
  body: ErrorBody,
): HttpErrorResponse {
  const response: Record<string, unknown> = { status, body };

  Object.defineProperties(response, {
    statusCode: {
      value: status,
      enumerable: false,
      configurable: true,
    },
    payload: {
      value: body,
      enumerable: false,
      configurable: true,
    },
    code: {
      value: body.code,
      enumerable: false,
      configurable: true,
    },
    message: {
      value: body.message,
      enumerable: false,
      configurable: true,
    },
  });

  if (!("error" in body)) {
    Object.defineProperty(body, "error", {
      value: {
        code: body.code,
        message: body.message,
        ...(body.details !== undefined
          ? { details: body.details }
          : {}),
      },
      enumerable: false,
      configurable: true,
    });
  }

  return response as unknown as HttpErrorResponse;
}