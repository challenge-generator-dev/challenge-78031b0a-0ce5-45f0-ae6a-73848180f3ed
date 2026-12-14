import {
  NewProduct,
  Product,
  ProductChanges,
} from "../../domain/products/product";

/**
 * Puerto de entrada de la aplicación para el catálogo de productos.
 *
 * Los adaptadores HTTP dependen de este contrato y no de una implementación
 * concreta. Cada método representa una intención completa del usuario: valida
 * la entrada, coordina el repositorio y devuelve el estado resultante. Los
 * errores de negocio se propagan como errores de dominio; el adaptador de
 * entrada decide su representación HTTP.
 */
export interface ProductUseCases {
  /**
   * Registra un producto nuevo, genera su identificador y garantiza que no se
   * duplique el nombre normalizado dentro del catálogo.
   */
  createProduct(input: NewProduct): Promise<Product>;

  /**
   * Devuelve el catálogo completo. Una tienda sin productos produce una lista
   * vacía, no un error.
   */
  listProducts(): Promise<Product[]>;

  /**
   * Obtiene un producto por su identificador. Si no existe, el caso de uso debe
   * lanzar ProductNotFoundError en lugar de devolver null al adaptador HTTP.
   */
  getProduct(id: string): Promise<Product>;

  /**
   * Aplica cambios parciales sobre un producto existente y devuelve la versión
   * actualizada. La operación valida los campos presentes y comprueba tanto la
   * existencia del producto como los conflictos de nombre.
   */
  updateProduct(id: string, changes: ProductChanges): Promise<Product>;

  /**
   * Elimina un producto existente. Una finalización correcta no necesita cuerpo
   * de respuesta y se traduce naturalmente en HTTP 204.
   */
  deleteProduct(id: string): Promise<void>;
}

/**
 * Alias que facilita nombrar el contrato desde la capa de infraestructura sin
 * introducir una segunda definición que pueda divergir con el tiempo.
 */
export type ProductApplicationPort = ProductUseCases;