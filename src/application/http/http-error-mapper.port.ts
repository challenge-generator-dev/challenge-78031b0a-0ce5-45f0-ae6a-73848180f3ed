import type { HttpErrorResponse } from "./http-error-response";

/**
 * Puerto de aplicación que traduce cualquier error capturado por la capa de
 * entrada en una respuesta HTTP estable y segura.
 *
 * La implementación concreta decide el código de estado, el código público y
 * el mensaje expuesto, pero nunca debe filtrar stack traces, nombres de tablas
 * ni detalles internos del SDK.
 */
export interface HttpErrorMapper {
  toHttp(error: unknown): HttpErrorResponse;
}