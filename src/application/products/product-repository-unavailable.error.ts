/**
 * Error de aplicación que representa una falla de disponibilidad del almacén.
 *
 * Los adaptadores de persistencia capturan los errores del SDK y lanzan este
 * tipo en la frontera. De esta forma los casos de uso y el mapeador HTTP no
 * importan clases de AWS, no exponen endpoints ni nombres de tablas y pueden
 * responder de manera uniforme.
 */

export const PRODUCT_REPOSITORY_UNAVAILABLE_CODE =
  "PRODUCT_REPOSITORY_UNAVAILABLE";

export type ProductRepositoryOperation =
  | "create"
  | "findById"
  | "findAll"
  | "update"
  | "delete"
  | "health"
  | "unknown";

export interface ProductRepositoryUnavailableOptions {
  cause?: unknown;
  operation?: ProductRepositoryOperation;
  details?: Readonly<Record<string, unknown>>;
}

const KNOWN_OPERATIONS: readonly ProductRepositoryOperation[] = [
  "create",
  "findById",
  "findAll",
  "update",
  "delete",
  "health",
  "unknown",
];

export class ProductRepositoryUnavailableError extends Error {
  readonly code = PRODUCT_REPOSITORY_UNAVAILABLE_CODE;
  readonly operation: ProductRepositoryOperation;
  readonly details?: Readonly<Record<string, unknown>>;

  constructor(
    operation: ProductRepositoryOperation,
    options?: ProductRepositoryUnavailableOptions,
  );
  constructor(
    message: string,
    options?: ProductRepositoryUnavailableOptions,
  );
  constructor(
    operationOrMessage: string,
    optionsOrCause: ProductRepositoryUnavailableOptions | unknown = {},
  ) {
    const options = normalizeOptions(optionsOrCause);
    const isOperation = (
      KNOWN_OPERATIONS as readonly string[]
    ).includes(operationOrMessage);
    const operation: ProductRepositoryOperation = isOperation
      ? (operationOrMessage as ProductRepositoryOperation)
      : (options.operation ?? "unknown");
    const message = isOperation
      ? buildOperationMessage(operation)
      : operationOrMessage;

    super(
      message,
      options.cause !== undefined ? { cause: options.cause } : undefined,
    );

    this.name = new.target.name;
    this.operation = operation;
    this.details = options.details;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Contexto seguro para logs estructurados: nunca incluye el error original
   * serializado porque podría contener datos de configuración del SDK.
   */
  toLogContext(): Readonly<Record<string, unknown>> {
    return {
      code: this.code,
      operation: this.operation,
      details: this.details ?? {},
    };
  }
}

export function isProductRepositoryUnavailableError(
  error: unknown,
): error is ProductRepositoryUnavailableError {
  return error instanceof ProductRepositoryUnavailableError;
}

function normalizeOptions(value: unknown): ProductRepositoryUnavailableOptions {
  if (value instanceof Error) {
    return { cause: value };
  }

  if (value !== null && typeof value === "object") {
    return value as ProductRepositoryUnavailableOptions;
  }

  return {};
}

function buildOperationMessage(operation: ProductRepositoryOperation): string {
  if (operation === "unknown") {
    return "El repositorio de productos no está disponible.";
  }

  return `El repositorio de productos no está disponible durante la operación "${operation}".`;
}