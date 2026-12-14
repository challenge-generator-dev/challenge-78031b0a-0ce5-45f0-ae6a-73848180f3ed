/**
 * Puerto de salida para la generación de identificadores.
 *
 * Los casos de uso no deben depender de randomUUID, de una secuencia de base de
 * datos ni de un formato concreto. Externalizar esta decisión permite que las
 * pruebas inyecten identificadores deterministas y que producción utilice UUID
 * sin cambiar la lógica de negocio.
 */
export interface IdGenerator {
  /**
   * Genera un identificador nuevo, no vacío y suficientemente único para el
   * espacio de productos. El llamador no debe interpretar su estructura.
   */
  generate(): string;
}

export type IdGeneratorFactory = () => IdGenerator;

/**
 * Validación defensiva para adaptadores que reciben un generador externo. Un
 * identificador en blanco produciría claves inválidas y errores difíciles de
 * diagnosticar en persistencia, por lo que se rechaza en la frontera.
 */
export function assertValidGeneratedId(id: string): string {
  if (typeof id !== "string" || id.trim().length === 0) {
    throw new Error("El generador de identificadores produjo un valor vacío.");
  }

  return id;
}

/**
 * Pequeña utilidad para pruebas y composición que necesitan fijar el siguiente
 * identificador sin introducir estado global. Cada llamada avanza la secuencia
 * y el prefijo facilita leer los escenarios de aceptación.
 */
export function createSequentialIdGenerator(
  prefix = "product",
  startAt = 1,
): IdGenerator {
  let sequence = startAt;

  return {
    generate(): string {
      const id = `${prefix}-${sequence}`;
      sequence += 1;
      return id;
    },
  };
}