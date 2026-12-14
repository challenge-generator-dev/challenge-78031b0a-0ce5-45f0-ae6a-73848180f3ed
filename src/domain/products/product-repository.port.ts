import { Product } from "./product";

/**
 * Puerto de salida para la persistencia de productos.
 *
 * La capa de aplicación depende únicamente de esta interfaz. Un adaptador
 * DynamoDB, una implementación en memoria para pruebas o cualquier otro
 * mecanismo de almacenamiento puede satisfacerla sin cambiar los casos de uso.
 *
 * Convenciones del contrato:
 * - `findById` devuelve null cuando el identificador no existe.
 * - `findAll` devuelve una colección vacía cuando no hay productos.
 * - `create`, `update` y `delete` completan su trabajo o lanzan un error; no
 *   devuelven banderas que obliguen al llamador a interpretar estados parciales.
 * - Los adaptadores traducen sus fallos de infraestructura a
 *   ProductRepositoryUnavailableError para no filtrar detalles del SDK.
 */
export interface ProductRepository {
  /**
   * Persiste un producto nuevo. La escritura debe ser condicionada a que el
   * identificador no exista previamente para evitar sobrescrituras silenciosas.
   */
  create(product: Product): Promise<void>;

  /**
   * Recupera un producto por su clave primaria, o null si no existe.
   */
  findById(id: string): Promise<Product | null>;

  /**
   * Recupera todos los productos visibles en el catálogo. La capa de aplicación
   * puede usarlo para listados y para aplicar reglas de unicidad de nombre sin
   * acoplarse a una consulta propietaria del motor de persistencia.
   */
  findAll(): Promise<Product[]>;

  /**
   * Reemplaza los datos modificables de un producto existente. La escritura
   * debe exigir que el identificador exista para no convertir una actualización
   * en una creación accidental.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina el producto identificado por id. La operación debe ser segura de
   * razonar en pruebas: si el elemento ya no existe, el caso de uso habrá
   * comprobado previamente la existencia o tratará el conflicto de forma
   * explícita.
   */
  delete(id: string): Promise<void>;
}

/**
 * Nombre alternativo útil en documentación y en pruebas que describen el
 * repositorio como un almacén del agregado Product.
 */
export type ProductRepositoryPort = ProductRepository;