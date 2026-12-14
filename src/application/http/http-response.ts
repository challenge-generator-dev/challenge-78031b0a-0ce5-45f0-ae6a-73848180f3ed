/**
 * Representación de una respuesta HTTP independiente del framework.
 *
 * La capa de aplicación puede producir una respuesta declarativa mediante
 * statusCode y body. Los adaptadores también pueden entregar un response nativo
 * que implemente status, json, send o end; por eso esas operaciones forman
 * parte opcional del contrato. El controlador comprueba su disponibilidad en
 * tiempo de ejecución antes de invocarlas.
 */
export type HttpResponseHeaders = Record<string, string | string[]>;

export interface HttpResponse<TBody = unknown> {
  statusCode?: number;
  body?: TBody;
  headers?: HttpResponseHeaders;
  status?(statusCode: number): unknown;
  json?(payload: unknown): unknown;
  send?(payload?: unknown): unknown;
  end?(): unknown;
  readonly [key: string]: unknown;
}