export type HealthStatus = "ok" | "degraded" | "unavailable";

export type DependencyHealthStatus = "available" | "unavailable";

/**
 * Estado interno de una dependencia evaluada durante la preparación.
 */
export interface DependencyHealth {
  readonly dependency: string;
  readonly status: DependencyHealthStatus;
  readonly detail?: string;
}

/**
 * Contrato público de GET /health.
 *
 * `dependency` identifica la dependencia que determina la preparación del
 * servicio. El estado y el código HTTP se calculan en la capa de aplicación;
 * este objeto no contiene mensajes del SDK, nombres de tabla ni endpoints.
 */
export interface HealthResponse {
  readonly status: string;
  readonly dependency: string;
}

export type HealthCheckResponse = HealthResponse;