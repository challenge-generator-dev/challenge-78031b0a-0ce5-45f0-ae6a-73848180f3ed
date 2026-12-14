import { randomUUID } from "node:crypto";

import type { IdGenerator } from "../../application/shared/id-generator.port";

const CANONICAL_UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Implementación del puerto de identidad basada en el generador criptográfico
 * de Node.js.
 *
 * El dominio recibe únicamente una cadena opaca: no necesita conocer el
 * algoritmo ni importar módulos de infraestructura. La comprobación del formato
 * evita propagar un identificador corrupto hacia la persistencia si la fuente
 * del runtime dejara de cumplir el contrato esperado.
 */
export class UuidIdGenerator implements IdGenerator {
  /**
   * Genera un UUID canónico en minúsculas. `randomUUID` produce un UUID v4 y
   * delega la entropía al sistema operativo, por lo que no depende de estado
   * mutable ni de una secuencia compartida entre instancias.
   */
  generate(): string {
    const id = randomUUID();

    if (!CANONICAL_UUID_PATTERN.test(id)) {
      throw new Error(
        "El generador del sistema no produjo un UUID canónico válido.",
      );
    }

    return id.toLowerCase();
  }
}

/**
 * Fábrica explícita para la composición en la raíz de la aplicación. Mantener
 * esta construcción separada facilita sustituir el adaptador por un generador
 * determinista en las pruebas sin modificar los casos de uso.
 */
export function createUuidIdGenerator(): IdGenerator {
  return new UuidIdGenerator();
}

export default UuidIdGenerator;