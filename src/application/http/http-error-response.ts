/**
 * Cuerpo uniforme para los errores expuestos por la API.
 *
 * Los detalles internos de infraestructura nunca forman parte de este contrato.
 * El mapper de errores decide qué información es segura publicar y conserva un
 * código estable para que los consumidores no dependan de mensajes variables.
 */
export interface HttpErrorDetail {
  field: string;
  message: string;
  readonly [key: string]: unknown;
}

export interface HttpErrorBody {
  code: string;
  message: string;
  details?: readonly HttpErrorDetail[];
  readonly [key: string]: unknown;
}

export interface HttpErrorEnvelope {
  error: HttpErrorBody;
  readonly [key: string]: unknown;
}

export interface HttpErrorResponse<
  TBody extends HttpErrorEnvelope = HttpErrorEnvelope,
> {
  statusCode: number;
  body: TBody;
  headers?: Record<string, string>;
  readonly [key: string]: unknown;
}