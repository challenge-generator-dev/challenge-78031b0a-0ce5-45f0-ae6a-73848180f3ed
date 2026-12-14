/**
 * Resultado normalizado de una comprobación de preparación.
 *
 * El contrato admite una representación booleana (`available`) y una textual
 * (`status`) para que la aplicación pueda traducir el resultado sin conocer el
 * SDK que ejecutó la comprobación. Los detalles opcionales deben ser seguros
 * para logs internos, nunca para una respuesta HTTP pública.
 */
export interface ReadinessCheckResult {
  readonly dependency?: string;
  readonly name?: string;
  readonly available?: boolean;
  readonly status?: string;
  readonly state?: string;
  readonly healthy?: boolean;
  readonly detail?: string;
  readonly message?: string;
  readonly [key: string]: unknown;
}

/**
 * Puerto de salida para verificar una dependencia externa.
 *
 * Una implementación puede resolver el resultado cuando la dependencia está
 * disponible o rechazar la promesa cuando no lo está. La capa de aplicación
 * decide en ambos casos qué estado HTTP corresponde, sin exponer errores del
 * proveedor.
 */
export interface ReadinessChecker {
  readonly dependency?: string;
  readonly name?: string;
  check(): Promise<ReadinessCheckResult>;
  checkReadiness?(): Promise<ReadinessCheckResult>;
}

export type ReadinessResult = ReadinessCheckResult;
export type DependencyReadiness = ReadinessCheckResult;