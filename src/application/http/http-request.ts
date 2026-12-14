/**
 * Representación de una solicitud HTTP en la capa de aplicación.
 *
 * El contrato no depende de Express ni de ningún otro framework. Los
 * adaptadores de infraestructura traducen su request nativo a esta forma antes
 * de invocar un caso de uso, lo que permite probar los controladores con
 * objetos simples y mantiene las decisiones de transporte fuera del dominio.
 *
 * Todos los campos son opcionales porque una operación puede no recibir cuerpo,
 * parámetros de ruta o query string. Cada consumidor valida únicamente los
 * datos que necesita antes de utilizarlos.
 */
export type HttpRequestHeaders = Record<
  string,
  string | string[] | undefined
>;

export interface HttpRequest<
  TBody = unknown,
  TParams extends Record<string, string> = Record<string, string>,
  TQuery extends Record<string, unknown> = Record<string, unknown>,
> {
  readonly method?: string;
  readonly path?: string;
  readonly url?: string;
  readonly headers?: HttpRequestHeaders;
  readonly params?: TParams;
  readonly query?: TQuery;
  readonly body?: TBody;
  readonly [key: string]: unknown;
}