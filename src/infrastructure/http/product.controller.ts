// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { HttpErrorMapper } from "../../application/http/http-error-mapper.port";
import type { HttpErrorResponse } from "../../application/http/http-error-response";
import type { HttpRequest } from "../../application/http/http-request";
import type { HttpResponse } from "../../application/http/http-response";
import type { ProductUseCases } from "../../application/products/product-use-cases.port";
import { InvalidProductError } from "../../domain/products/product.errors";
import type {
  NewProduct,
  ProductChanges,
} from "../../domain/products/product";

const MAX_PRODUCT_ID_LENGTH = 200;

interface ResponseLike {
  status?: (statusCode: number) => unknown;
  statusCode?: number;
  body?: unknown;
  json?: (payload: unknown) => unknown;
  send?: (payload?: unknown) => unknown;
  end?: () => unknown;
}

/**
 * Adaptador de entrada HTTP para el catálogo.
 *
 * El controlador no conoce Express ni valida reglas de negocio: extrae datos
 * del contrato HTTP, delega en los casos de uso y entrega los errores al puerto
 * de mapeo. Las funciones de escritura admiten tanto respuestas Express como
 * dobles sencillos usados en las pruebas.
 */
export class ProductController {
  constructor(
    private readonly useCases: ProductUseCases,
    private readonly errors: HttpErrorMapper,
  ) {}

  async create(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async getById(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async list(_req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async update(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async delete(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private respondWithError(res: HttpResponse, error: unknown): void {
    throw new Error('TODO(reto): respondWithError');
  }
}

function readRequestBody(request: HttpRequest): unknown {
  const source = request as unknown as { body?: unknown };
  return source.body;
}

function readRouteValue(request: HttpRequest, name: string): unknown {
  const source = request as unknown as {
    params?: Record<string, unknown>;
    pathParams?: Record<string, unknown>;
    pathParameters?: Record<string, unknown>;
    param?: (parameterName: string) => unknown;
    [key: string]: unknown;
  };

  const containers = [
    source.params,
    source.pathParams,
    source.pathParameters,
  ];

  for (const container of containers) {
    if (
      container !== null &&
      typeof container === "object" &&
      name in container
    ) {
      return container[name];
    }
  }

  if (typeof source.param === "function") {
    const value = source.param(name);
    if (value !== undefined) {
      return value;
    }
  }

  return source[name];
}

function extractProductId(request: HttpRequest): string | null {
  const rawId = readRouteValue(request, "id");

  if (typeof rawId !== "string") {
    return null;
  }

  const id = rawId.trim();

  if (
    id.length === 0 ||
    id.length > MAX_PRODUCT_ID_LENGTH ||
    /[\s/\\?#\u0000-\u001f]/.test(id)
  ) {
    return null;
  }

  return id;
}

function invalidProductIdError(): InvalidProductError {
  return new InvalidProductError([
    {
      field: "id",
      message:
        "El identificador del producto debe ser un texto no vacío y con un formato válido.",
    },
  ]);
}

function readMappedStatus(mapped: HttpErrorResponse): number {
  const source = mapped as unknown as Record<string, unknown>;
  const candidate =
    typeof source.status === "number"
      ? source.status
      : typeof source.statusCode === "number"
        ? source.statusCode
        : null;

  if (
    candidate === null ||
    !Number.isInteger(candidate) ||
    candidate < 100 ||
    candidate > 599
  ) {
    return 500;
  }

  return candidate;
}

function readMappedBody(mapped: HttpErrorResponse): unknown {
  const source = mapped as unknown as Record<string, unknown>;

  if ("body" in source) {
    return source.body;
  }

  if ("payload" in source) {
    return source.payload;
  }

  const { status: _status, statusCode: _statusCode, ...rest } = source;
  return rest;
}

function invokeStatus(
  response: HttpResponse,
  statusCode: number,
): ResponseLike {
  const original = response as unknown as ResponseLike;
  const statusMethod = original.status;
  let target = original;

  if (typeof statusMethod === "function") {
    const result = statusMethod.call(original, statusCode);

    if (result !== null && typeof result === "object") {
      const candidate = result as ResponseLike;
      if (hasResponseMethod(candidate)) {
        target = candidate;
      }
    }
  }

  if (target === original) {
    try {
      target.statusCode = statusCode;
    } catch {
      // Algunos dobles exponen statusCode como propiedad de solo lectura.
    }
  }

  return target;
}

function hasResponseMethod(response: ResponseLike): boolean {
  return (
    typeof response.json === "function" ||
    typeof response.send === "function" ||
    typeof response.end === "function"
  );
}

function sendJson(
  response: HttpResponse,
  statusCode: number,
  payload: unknown,
): void {
  const target = invokeStatus(response, statusCode);

  if (typeof target.json === "function") {
    target.json.call(target, payload);
    return;
  }

  if (typeof target.send === "function") {
    target.send.call(target, payload);
    return;
  }

  if (typeof target.end === "function") {
    target.body = payload;
    target.end.call(target);
    return;
  }

  target.body = payload;
}

function sendNoContent(response: HttpResponse): void {
  const target = invokeStatus(response, 204);

  if (typeof target.end === "function") {
    target.end.call(target);
    return;
  }

  if (typeof target.send === "function") {
    target.send.call(target);
    return;
  }

  target.body = undefined;
}