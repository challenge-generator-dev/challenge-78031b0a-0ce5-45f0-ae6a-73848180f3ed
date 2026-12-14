import {
  ConditionalCheckFailedException,
} from "@aws-sdk/client-dynamodb";
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
  type DynamoDBDocumentClient,
} from "@aws-sdk/lib-dynamodb";

import type { HttpErrorMapper } from "../application/http/http-error-mapper.port";
import type { HttpRequest } from "../application/http/http-request";
import type { HttpResponse } from "../application/http/http-response";
import { ProductRepositoryUnavailableError } from "../application/products/product-repository-unavailable.error";
import type { ProductUseCases } from "../application/products/product-use-cases.port";
import { ProductService } from "../application/products/product.service";
import type { IdGenerator } from "../application/shared/id-generator.port";
import {
  InvalidProductError,
  ProductNotFoundError,
} from "../domain/products/product.errors";
import type { Product } from "../domain/products/product";
import type { ProductRepository } from "../domain/products/product-repository.port";
import { ProductController } from "../infrastructure/http/product.controller";
import { DynamoProductRepository } from "../infrastructure/persistence/dynamodb/dynamo-product.repository";

interface UseCaseMocks {
  createProduct: jest.Mock;
  listProducts: jest.Mock;
  getProduct: jest.Mock;
  updateProduct: jest.Mock;
  deleteProduct: jest.Mock;
}

interface FakeHttpResponse {
  statusCode: number;
  body: unknown;
  status: jest.Mock;
  json: jest.Mock;
  send: jest.Mock;
  end: jest.Mock;
}

const sampleProduct: Product = {
  id: "product-1",
  name: "Teclado mecánico",
  description: "Teclado con switches táctiles",
  price: 120000,
  stock: 5,
};

function buildUseCases(overrides: Partial<UseCaseMocks> = {}): {
  useCases: ProductUseCases;
  mocks: UseCaseMocks;
} {
  const mocks: UseCaseMocks = {
    createProduct: jest.fn(),
    listProducts: jest.fn(),
    getProduct: jest.fn(),
    updateProduct: jest.fn(),
    deleteProduct: jest.fn(),
    ...overrides,
  };

  return {
    useCases: mocks as unknown as ProductUseCases,
    mocks,
  };
}

function buildErrorMapper(implementation?: jest.Mock): {
  mapper: HttpErrorMapper;
  toHttp: jest.Mock;
} {
  const toHttp =
    implementation ??
    jest.fn().mockReturnValue({
      status: 500,
      body: {
        code: "INTERNAL_ERROR",
        message: "Ocurrió un error interno.",
      },
    });

  return {
    mapper: { toHttp } as unknown as HttpErrorMapper,
    toHttp,
  };
}

function buildRequest(
  body: unknown,
  params: Record<string, string> = {},
): HttpRequest {
  return { body, params } as unknown as HttpRequest;
}

function buildResponse(): FakeHttpResponse {
  const response = {
    statusCode: 200,
    body: undefined,
  } as unknown as FakeHttpResponse;

  response.status = jest.fn((statusCode: number) => {
    response.statusCode = statusCode;
    return response;
  });
  response.json = jest.fn((payload: unknown) => {
    response.body = payload;
    return response;
  });
  response.send = jest.fn((payload?: unknown) => {
    response.body = payload;
    return response;
  });
  response.end = jest.fn(() => response);

  return response;
}

function asHttpResponse(response: FakeHttpResponse): HttpResponse {
  return response as unknown as HttpResponse;
}

interface InMemoryRepository {
  repository: ProductRepository;
  state: Map<string, Product>;
  mocks: {
    create: jest.Mock;
    findById: jest.Mock;
    findAll: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
}

function buildInMemoryRepository(seed: Product[] = []): InMemoryRepository {
  const state = new Map<string, Product>(
    seed.map((product) => [product.id, { ...product }]),
  );

  const mocks = {
    create: jest.fn(async (product: Product) => {
      state.set(product.id, { ...product });
    }),
    findById: jest.fn(async (id: string) => {
      const product = state.get(id);
      return product ? { ...product } : null;
    }),
    findAll: jest.fn(async () =>
      Array.from(state.values()).map((product) => ({ ...product })),
    ),
    update: jest.fn(async (product: Product) => {
      state.set(product.id, { ...product });
    }),
    delete: jest.fn(async (id: string) => {
      state.delete(id);
    }),
  };

  return {
    repository: mocks as unknown as ProductRepository,
    state,
    mocks,
  };
}

interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  [key: string]: unknown;
}

interface FakeDocumentClient {
  client: DynamoDBDocumentClient;
  items: Map<string, ProductItem>;
  send: jest.Mock;
}

function conditionalFailure(): Error {
  return new ConditionalCheckFailedException({
    $metadata: {},
    message: "The conditional request failed.",
  });
}

function cloneItem(item: ProductItem): ProductItem {
  return { ...item };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function applyUpdateExpression(
  current: ProductItem,
  input: Record<string, unknown>,
): ProductItem {
  const updated = cloneItem(current);
  const names = (input.ExpressionAttributeNames ?? {}) as Record<
    string,
    string
  >;
  const values = (input.ExpressionAttributeValues ?? {}) as Record<
    string,
    unknown
  >;
  const expression =
    typeof input.UpdateExpression === "string"
      ? input.UpdateExpression
      : "";

  for (const [alias, attribute] of Object.entries(names)) {
    const match = new RegExp(
      `${escapeRegExp(alias)}\\s*=\\s*(:[A-Za-z0-9_]+)`,
    ).exec(expression);

    if (match && match[1] in values) {
      updated[attribute] = values[match[1]];
    }
  }

  const directAssignments =
    /([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(:[A-Za-z0-9_]+)/g;
  let assignment: RegExpExecArray | null;

  while ((assignment = directAssignments.exec(expression)) !== null) {
    const attribute = assignment[1];
    const valueToken = assignment[2];

    if (attribute !== "id" && valueToken in values) {
      updated[attribute] = values[valueToken];
    }
  }

  return updated;
}

function buildDocumentClient(seed: ProductItem[] = []): FakeDocumentClient {
  const items = new Map<string, ProductItem>(
    seed.map((item) => [item.id, cloneItem(item)]),
  );

  const send = jest.fn(async (command: unknown) => {
    if (command instanceof PutCommand) {
      const input = (command as PutCommand).input as Record<string, unknown>;
      const item = input.Item as ProductItem;
      const condition =
        typeof input.ConditionExpression === "string"
          ? input.ConditionExpression
          : "";

      if (condition.includes("attribute_not_exists") && items.has(item.id)) {
        throw conditionalFailure();
      }

      if (condition.includes("attribute_exists") && !items.has(item.id)) {
        throw conditionalFailure();
      }

      items.set(item.id, cloneItem(item));
      return {};
    }

    if (command instanceof GetCommand) {
      const input = (command as GetCommand).input as Record<string, unknown>;
      const key = input.Key as { id: string };
      const item = items.get(key.id);
      return item ? { Item: cloneItem(item) } : {};
    }

    if (command instanceof ScanCommand) {
      return {
        Items: Array.from(items.values()).map(cloneItem),
        Count: items.size,
      };
    }

    if (command instanceof UpdateCommand) {
      const input = (command as UpdateCommand).input as Record<
        string,
        unknown
      >;
      const key = input.Key as { id: string };
      const current = items.get(key.id);
      const condition =
        typeof input.ConditionExpression === "string"
          ? input.ConditionExpression
          : "";

      if (!current && condition.includes("attribute_exists")) {
        throw conditionalFailure();
      }

      const base: ProductItem = current
        ? cloneItem(current)
        : { id: key.id, name: "", description: "", price: 0, stock: 0 };
      const updated = applyUpdateExpression(base, input);
      items.set(key.id, updated);
      return { Attributes: cloneItem(updated) };
    }

    if (command instanceof DeleteCommand) {
      const input = (command as DeleteCommand).input as Record<
        string,
        unknown
      >;
      const key = input.Key as { id: string };
      const condition =
        typeof input.ConditionExpression === "string"
          ? input.ConditionExpression
          : "";

      if (condition.includes("attribute_exists") && !items.has(key.id)) {
        throw conditionalFailure();
      }

      items.delete(key.id);
      return {};
    }

    throw new Error("Comando de DynamoDB no soportado por el doble.");
  });

  return {
    client: { send } as unknown as DynamoDBDocumentClient,
    items,
    send,
  };
}

describe("ProductService", () => {
  it("crea un producto válido con identidad generada", async () => {
    const { repository, state, mocks } = buildInMemoryRepository();
    const idGenerator: IdGenerator = { generate: () => "generated-1" };
    const service = new ProductService(repository, idGenerator);
    const input = {
      name: "Teclado mecánico",
      description: "Teclado con switches táctiles",
      price: 120000,
      stock: 5,
    };

    const product = await service.create(input);

    expect(product).toEqual({ id: "generated-1", ...input });
    expect(state.get("generated-1")).toEqual(product);
    expect(mocks.create).toHaveBeenCalledTimes(1);
  });

  it("consulta y lista productos persistidos", async () => {
    const second: Product = {
      ...sampleProduct,
      id: "product-2",
      name: "Mouse inalámbrico",
    };
    const { repository } = buildInMemoryRepository([sampleProduct, second]);
    const service = new ProductService(repository, {
      generate: () => "unused",
    });

    await expect(service.getById("product-1")).resolves.toEqual(
      sampleProduct,
    );
    await expect(service.list()).resolves.toEqual([sampleProduct, second]);
  });

  it("actualiza solo los campos permitidos", async () => {
    const { repository, state, mocks } = buildInMemoryRepository([
      sampleProduct,
    ]);
    const service = new ProductService(repository, {
      generate: () => "unused",
    });

    const updated = await service.update("product-1", {
      price: 99000,
      stock: 3,
    });

    expect(updated).toEqual({
      ...sampleProduct,
      price: 99000,
      stock: 3,
    });
    expect(updated.id).toBe(sampleProduct.id);
    expect(state.get("product-1")).toEqual(updated);
    expect(mocks.update).toHaveBeenCalledWith(updated);
  });

  it("elimina un producto existente", async () => {
    const { repository, state, mocks } = buildInMemoryRepository([
      sampleProduct,
    ]);
    const service = new ProductService(repository, {
      generate: () => "unused",
    });

    await expect(service.delete("product-1")).resolves.toBeUndefined();

    expect(mocks.delete).toHaveBeenCalledWith("product-1");
    expect(state.has("product-1")).toBe(false);
  });

  it("rechaza datos inválidos sin persistir", async () => {
    const { repository, mocks } = buildInMemoryRepository([sampleProduct]);
    const service = new ProductService(repository, {
      generate: () => "generated-1",
    });

    await expect(
      service.create({
        name: " ",
        description: "Producto inválido",
        price: -1,
        stock: -2,
      }),
    ).rejects.toBeInstanceOf(InvalidProductError);

    await expect(
      service.update("product-1", { price: -10 }),
    ).rejects.toBeInstanceOf(InvalidProductError);

    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("informa cuando el producto consultado no existe", async () => {
    const { repository } = buildInMemoryRepository();
    const service = new ProductService(repository, {
      generate: () => "unused",
    });

    await expect(service.getById("missing")).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
  });
});

describe("DynamoProductRepository", () => {
  it("guarda y recupera un producto por su identificador", async () => {
    const fake = buildDocumentClient();
    const repository = new DynamoProductRepository(
      fake.client,
      "products-test",
    );

    await repository.save(sampleProduct);
    const found = await repository.findById(sampleProduct.id);

    expect(found).toEqual(sampleProduct);
  });

  it("devuelve una lista vacía cuando no hay productos", async () => {
    const fake = buildDocumentClient();
    const repository = new DynamoProductRepository(
      fake.client,
      "products-test",
    );

    await expect(repository.list()).resolves.toEqual([]);
  });

  it("no actualiza incondicionalmente un producto inexistente", async () => {
    const fake = buildDocumentClient();
    const repository = new DynamoProductRepository(
      fake.client,
      "products-test",
    );
    const absent: Product = { ...sampleProduct, id: "absent" };

    await expect(repository.update(absent)).resolves.toBe(false);
    expect(fake.items.has("absent")).toBe(false);
  });

  it("elimina de forma idempotente un identificador ausente", async () => {
    const fake = buildDocumentClient();
    const repository = new DynamoProductRepository(
      fake.client,
      "products-test",
    );

    await expect(repository.delete("absent")).resolves.toBeUndefined();
    expect(fake.items.size).toBe(0);
  });

  it("traduce un fallo del cliente documental", async () => {
    const send = jest
      .fn()
      .mockRejectedValue(
        new Error("connect ECONNREFUSED 10.0.0.8:8000"),
      );
    const repository = new DynamoProductRepository(
      { send } as unknown as DynamoDBDocumentClient,
      "products-test",
    );

    await expect(repository.findById("product-1")).rejects.toBeInstanceOf(
      ProductRepositoryUnavailableError,
    );
  });
});

describe("ProductController", () => {
  it("responde 201 al crear un producto", async () => {
    const createProduct = jest.fn().mockResolvedValue(sampleProduct);
    const { useCases } = buildUseCases({ createProduct });
    const { mapper } = buildErrorMapper();
    const controller = new ProductController(useCases, mapper);
    const response = buildResponse();
    const input = {
      name: sampleProduct.name,
      description: sampleProduct.description,
      price: sampleProduct.price,
      stock: sampleProduct.stock,
    };

    await controller.create(
      buildRequest(input),
      asHttpResponse(response),
    );

    expect(createProduct).toHaveBeenCalledWith(input);
    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual(sampleProduct);
  });

  it("responde 200 en consultas individuales y listados", async () => {
    const getProduct = jest.fn().mockResolvedValue(sampleProduct);
    const listProducts = jest
      .fn()
      .mockResolvedValue([sampleProduct]);
    const { useCases } = buildUseCases({ getProduct, listProducts });
    const { mapper } = buildErrorMapper();
    const controller = new ProductController(useCases, mapper);

    const getResponse = buildResponse();
    await controller.getById(
      buildRequest(undefined, { id: sampleProduct.id }),
      asHttpResponse(getResponse),
    );

    const listResponse = buildResponse();
    await controller.list(
      buildRequest(undefined),
      asHttpResponse(listResponse),
    );

    expect(getProduct).toHaveBeenCalledWith(sampleProduct.id);
    expect(getResponse.statusCode).toBe(200);
    expect(getResponse.body).toEqual(sampleProduct);
    expect(listResponse.statusCode).toBe(200);
    expect(listResponse.body).toEqual([sampleProduct]);
  });

  it("responde según la operación de actualización o borrado", async () => {
    const updated = { ...sampleProduct, stock: 9 };
    const updateProduct = jest.fn().mockResolvedValue(updated);
    const deleteProduct = jest.fn().mockResolvedValue(undefined);
    const { useCases } = buildUseCases({
      updateProduct,
      deleteProduct,
    });
    const { mapper } = buildErrorMapper();
    const controller = new ProductController(useCases, mapper);

    const updateResponse = buildResponse();
    await controller.update(
      buildRequest({ stock: 9 }, { id: sampleProduct.id }),
      asHttpResponse(updateResponse),
    );

    const deleteResponse = buildResponse();
    await controller.delete(
      buildRequest(undefined, { id: sampleProduct.id }),
      asHttpResponse(deleteResponse),
    );

    expect(updateProduct).toHaveBeenCalledWith(sampleProduct.id, {
      stock: 9,
    });
    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body).toEqual(updated);
    expect(deleteProduct).toHaveBeenCalledWith(sampleProduct.id);
    expect(deleteResponse.statusCode).toBe(204);
    expect(deleteResponse.body).toBeUndefined();
    expect(deleteResponse.json).not.toHaveBeenCalled();
  });

  it("rechaza un identificador HTTP malformado", async () => {
    const scenarios = [
      { method: "getById" as const, params: {} },
      { method: "update" as const, params: { id: "bad id" } },
      { method: "delete" as const, params: { id: "   " } },
    ];

    for (const scenario of scenarios) {
      const { useCases, mocks } = buildUseCases();
      const toHttp = jest.fn().mockReturnValue({
        status: 400,
        body: {
          code: "INVALID_PRODUCT_DATA",
          message: "El identificador no es válido.",
        },
      });
      const { mapper } = buildErrorMapper(toHttp);
      const controller = new ProductController(useCases, mapper);
      const response = buildResponse();

      await controller[scenario.method](
        buildRequest({ stock: 1 }, scenario.params),
        asHttpResponse(response),
      );

      expect(toHttp).toHaveBeenCalledTimes(1);
      expect(response.statusCode).toBe(400);
      expect(mocks.getProduct).not.toHaveBeenCalled();
      expect(mocks.updateProduct).not.toHaveBeenCalled();
      expect(mocks.deleteProduct).not.toHaveBeenCalled();
    }
  });

  it("delega la inexistencia del producto al mapeador", async () => {
    const notFound = new ProductNotFoundError("missing");
    const getProduct = jest.fn().mockRejectedValue(notFound);
    const { useCases } = buildUseCases({ getProduct });
    const mappedBody = {
      code: "PRODUCT_NOT_FOUND",
      message: "Producto no encontrado.",
    };
    const toHttp = jest.fn().mockReturnValue({
      status: 404,
      body: mappedBody,
    });
    const { mapper } = buildErrorMapper(toHttp);
    const controller = new ProductController(useCases, mapper);
    const response = buildResponse();

    await controller.getById(
      buildRequest(undefined, { id: "missing" }),
      asHttpResponse(response),
    );

    expect(toHttp).toHaveBeenCalledWith(notFound);
    expect(response.statusCode).toBe(404);
    expect(response.body).toEqual(mappedBody);
  });

  it("delega errores inesperados sin exponerlos", async () => {
    const sensitive = "password=secreto; dsn=interno";
    const failure = new Error(sensitive);
    const listProducts = jest.fn().mockRejectedValue(failure);
    const { useCases } = buildUseCases({ listProducts });
    const toHttp = jest.fn().mockReturnValue({
      status: 500,
      body: {
        code: "INTERNAL_ERROR",
        message: "Ocurrió un error interno.",
      },
    });
    const { mapper } = buildErrorMapper(toHttp);
    const controller = new ProductController(useCases, mapper);
    const response = buildResponse();

    await controller.list(
      buildRequest(undefined),
      asHttpResponse(response),
    );

    expect(toHttp).toHaveBeenCalledWith(failure);
    expect(response.statusCode).toBe(500);
    expect(JSON.stringify(response.body)).not.toContain(sensitive);
    expect(JSON.stringify(response.body)).not.toContain("password");
  });
});