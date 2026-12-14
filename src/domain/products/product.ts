/**
 * Modelo del catálogo de productos.
 *
 * Este módulo pertenece al dominio: no conoce Express, DynamoDB ni variables de
 * entorno. Las interfaces describen el contrato público de la API y las
 * funciones auxiliares concentran las reglas que deben cumplirse tanto al crear
 * como al actualizar un producto. Los adaptadores de entrada y salida trabajan
 * con copias de estos objetos en lugar de mutar el estado recibido.
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface NewProduct {
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface ProductChanges {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}

/**
 * Describe un problema de validación sin acoplarlo a un framework HTTP.
 * La capa de aplicación decide si lo convierte en una respuesta 400.
 */
export interface ProductValidationIssue {
  field: string;
  message: string;
  value?: unknown;
}

export const PRODUCT_RULES = Object.freeze({
  nameMinLength: 1,
  nameMaxLength: 120,
  descriptionMaxLength: 1000,
  minimumPrice: 0.01,
  minimumStock: 0,
});

/**
 * La comparación de nombres ignora mayúsculas, espacios repetidos y espacios
 * en los extremos. Así "  Teclado   Mecánico " y "teclado mecánico" representan
 * el mismo nombre a efectos de unicidad.
 */
export function normalizeProductName(name: string): string {
  if (typeof name !== "string") {
    return "";
  }

  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

export function hasProductChanges(changes: ProductChanges): boolean {
  if (changes === null || typeof changes !== "object") {
    return false;
  }

  return Object.values(changes).some((value) => value !== undefined);
}

export function validateNewProduct(input: NewProduct): ProductValidationIssue[] {
  if (input === null || typeof input !== "object") {
    return [
      {
        field: "product",
        message: "El cuerpo de la solicitud debe ser un objeto de producto.",
      },
    ];
  }

  const issues: ProductValidationIssue[] = [];
  validateName(input.name, issues);
  validateDescription(input.description, issues);
  validatePrice(input.price, issues);
  validateStock(input.stock, issues);
  return issues;
}

export function validateProductChanges(
  changes: ProductChanges,
): ProductValidationIssue[] {
  if (changes === null || typeof changes !== "object") {
    return [
      {
        field: "product",
        message: "Los cambios deben enviarse como un objeto.",
      },
    ];
  }

  const issues: ProductValidationIssue[] = [];

  if (!hasProductChanges(changes)) {
    issues.push({
      field: "product",
      message: "La actualización debe incluir al menos un campo modificable.",
    });
    return issues;
  }

  if (changes.name !== undefined) {
    validateName(changes.name, issues);
  }

  if (changes.description !== undefined) {
    validateDescription(changes.description, issues);
  }

  if (changes.price !== undefined) {
    validatePrice(changes.price, issues);
  }

  if (changes.stock !== undefined) {
    validateStock(changes.stock, issues);
  }

  return issues;
}

/**
 * Construye la nueva versión del agregado conservando su identidad. El objeto
 * recibido nunca se modifica, lo que simplifica las pruebas y evita efectos
 * colaterales cuando un caso de uso falla después de validar.
 */
export function mergeProductChanges(
  current: Product,
  changes: ProductChanges,
): Product {
  return {
    id: current.id,
    name: changes.name !== undefined ? changes.name : current.name,
    description:
      changes.description !== undefined
        ? changes.description
        : current.description,
    price: changes.price !== undefined ? changes.price : current.price,
    stock: changes.stock !== undefined ? changes.stock : current.stock,
  };
}

function validateName(name: unknown, issues: ProductValidationIssue[]): void {
  if (typeof name !== "string") {
    issues.push({
      field: "name",
      message: "El nombre es obligatorio y debe ser texto.",
      value: name,
    });
    return;
  }

  const normalized = normalizeProductName(name);

  if (normalized.length < PRODUCT_RULES.nameMinLength) {
    issues.push({
      field: "name",
      message: "El nombre no puede estar vacío.",
      value: name,
    });
  }

  if (normalized.length > PRODUCT_RULES.nameMaxLength) {
    issues.push({
      field: "name",
      message: `El nombre no puede superar ${PRODUCT_RULES.nameMaxLength} caracteres.`,
      value: name,
    });
  }
}

function validateDescription(
  description: unknown,
  issues: ProductValidationIssue[],
): void {
  if (typeof description !== "string") {
    issues.push({
      field: "description",
      message: "La descripción es obligatoria y debe ser texto.",
      value: description,
    });
    return;
  }

  if (description.length > PRODUCT_RULES.descriptionMaxLength) {
    issues.push({
      field: "description",
      message: `La descripción no puede superar ${PRODUCT_RULES.descriptionMaxLength} caracteres.`,
      value: description,
    });
  }
}

function validatePrice(price: unknown, issues: ProductValidationIssue[]): void {
  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < PRODUCT_RULES.minimumPrice
  ) {
    issues.push({
      field: "price",
      message: "El precio debe ser un número finito mayor que cero.",
      value: price,
    });
  }
}

function validateStock(stock: unknown, issues: ProductValidationIssue[]): void {
  if (
    typeof stock !== "number" ||
    !Number.isInteger(stock) ||
    stock < PRODUCT_RULES.minimumStock
  ) {
    issues.push({
      field: "stock",
      message: "El stock debe ser un número entero mayor o igual que cero.",
      value: stock,
    });
  }
}