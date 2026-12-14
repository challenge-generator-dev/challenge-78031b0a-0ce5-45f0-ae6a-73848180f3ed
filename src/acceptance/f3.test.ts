import type { HttpErrorResponse } from "../application/http/http-error-response";
import { ProductHttpErrorMapper } from "../application/http/product-http-error.mapper";
import { ProductRepositoryUnavailableError } from "../application/products/product-repository-unavailable.error";
import {
  InvalidProductError,
  ProductNotFoundError,
} from "../domain/products/product.errors";

function readResponse(response: HttpErrorResponse): {
  status: number;
  body: Record<string, unknown>;
} {
  const raw = response as unknown as {
    status?: number;
    statusCode?: number;
    body?: unknown;
  };

  return {
    status: raw.status ?? raw.statusCode ?? 0,
    body: (raw.body ?? {}) as Record<string, unknown>,
  };
}

describe("ProductHttpErrorMapper", () => {
  const mapper = new ProductHttpErrorMapper();

  it("mapea validación a 400 con detalles de campos", () => {
    const error = new InvalidProductError([
      {
        field: "price",
        message: "El precio debe ser un número finito mayor que cero.",
        value: -5,
      },
    ]);

    const { status, body } = readResponse(mapper.toHttp(error));

    expect(status).toBe(400);
    expect(body.code).toBe(error.code);
    expect(body.details).toEqual([
      {
        field: "price",
        message: "El precio debe ser un número finito mayor que cero.",
      },
    ]);
    expect(JSON.stringify(body)).not.toContain("-5");
  });

  it("mapea inexistencia a 404", () => {
    const error = new ProductNotFoundError("product-secret");

    const { status, body } = readResponse(mapper.toHttp(error));

    expect(status).toBe(404);
    expect(body.code).toBe(error.code);
    expect(body.message).toEqual(
      expect.stringMatching(/no encontrad/i),
    );
    expect(JSON.stringify(body)).not.toContain("product-secret");
  });

  it("mapea indisponibilidad a 503", () => {
    const error = new ProductRepositoryUnavailableError(
      "No fue posible acceder al almacenamiento de productos.",
      {
        cause: new Error("connect ECONNREFUSED 10.0.0.8:8000"),
        details: {
          endpoint: "http://internal-dynamodb",
          table: "products-secret",
        },
      },
    );

    const { status, body } = readResponse(mapper.toHttp(error));
    const serialized = JSON.stringify(body);

    expect(status).toBe(503);
    expect(body.code).toBe(error.code);
    expect(serialized).not.toContain("10.0.0.8");
    expect(serialized).not.toContain("internal-dynamodb");
    expect(serialized).not.toContain("products-secret");
  });

  it("oculta un error desconocido", () => {
    const sensitive = "usuario=admin; password=secreto";
    const error = new Error(sensitive);

    const { status, body } = readResponse(mapper.toHttp(error));
    const serialized = JSON.stringify(body);

    expect(status).toBe(500);
    expect(body.code).toBe("INTERNAL_ERROR");
    expect(serialized).not.toContain(sensitive);
    expect(serialized).not.toContain("password");
    expect(serialized).not.toContain("stack");
  });

  it("maneja valores lanzados que no son Error", () => {
    const values: unknown[] = ["fallo", null, { reason: "desconocido" }];

    for (const value of values) {
      const { status, body } = readResponse(mapper.toHttp(value));

      expect(status).toBe(500);
      expect(body.code).toBe("INTERNAL_ERROR");
      expect(typeof body.message).toBe("string");
    }
  });
});