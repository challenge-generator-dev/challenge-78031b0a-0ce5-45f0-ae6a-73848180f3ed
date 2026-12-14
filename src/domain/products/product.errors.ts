import { ProductValidationIssue } from "./product";

/**
 * Jerarquía de errores de dominio para el catálogo.
 *
 * Las capas externas no necesitan interpretar mensajes para reaccionar: cada
 * error expone un código estable y los datos relevantes del conflicto. El
 * adaptador HTTP puede traducirlos a 400, 404 o 409 sin conocer reglas de
 * negocio, y las pruebas pueden afirmar sobre el tipo de error.
 */

export interface ProductDomainErrorOptions {
  cause?: unknown;
}

export class ProductDomainError extends Error {
  readonly code: string;

  constructor(
    code: string,
    message: string,
    options: ProductDomainErrorOptions = {},
  ) {
    super(
      message,
      options.cause !== undefined ? { cause: options.cause } : undefined,
    );

    this.name = new.target.name;
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class InvalidProductError extends ProductDomainError {
  readonly issues: readonly ProductValidationIssue[];

  constructor(
    issues: readonly ProductValidationIssue[] | string,
    message = "Los datos del producto no son válidos.",
  ) {
    const normalizedIssues: readonly ProductValidationIssue[] =
      typeof issues === "string"
        ? [{ field: "product", message: issues }]
        : [...issues];

    super("INVALID_PRODUCT", message);
    this.issues = normalizedIssues;
  }
}

export class ProductNotFoundError extends ProductDomainError {
  readonly productId: string;

  constructor(productId: string) {
    super(
      "PRODUCT_NOT_FOUND",
      `No existe un producto con el identificador "${productId}".`,
    );
    this.productId = productId;
  }
}

export class ProductAlreadyExistsError extends ProductDomainError {
  readonly productId: string;

  constructor(productId: string) {
    super(
      "PRODUCT_ALREADY_EXISTS",
      `Ya existe un producto con el identificador "${productId}".`,
    );
    this.productId = productId;
  }
}

export class DuplicateProductNameError extends ProductDomainError {
  readonly productName: string;

  constructor(productName: string) {
    super(
      "DUPLICATE_PRODUCT_NAME",
      `Ya existe un producto con el nombre "${productName}".`,
    );
    this.productName = productName;
  }
}

export class EmptyProductChangesError extends ProductDomainError {
  constructor() {
    super(
      "EMPTY_PRODUCT_CHANGES",
      "La actualización debe incluir al menos un campo modificable.",
    );
  }
}

export function isProductDomainError(
  error: unknown,
): error is ProductDomainError {
  return error instanceof ProductDomainError;
}

/**
 * Alias de vocabulario para consumidores que nombran la validación desde la
 * perspectiva del caso de uso. Se conserva una sola implementación para que
 * los instanceof y el código público permanezcan estables.
 */
export {
  InvalidProductError as ProductValidationError,
  DuplicateProductNameError as ProductNameAlreadyExistsError,
};