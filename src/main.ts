import { Router } from "express";
import type { Express } from "express";

import { ProductHttpErrorMapper } from "./application/http/product-http-error.mapper";
import type { ReadinessChecker } from "./application/health/readiness-checker.port";
import type { ProductUseCases } from "./application/products/product-use-cases.port";
import { ProductService } from "./application/products/product.service";
import * as dynamoClientsModule from "./infrastructure/aws/dynamodb-clients";
import type { DynamoDbClients } from "./infrastructure/aws/dynamodb-clients";
import {
  loadEnvironment,
  type Environment,
} from "./infrastructure/config/environment";
import { DynamoDbHealthChecker } from "./infrastructure/health/dynamodb-health.checker";
import { createApp } from "./infrastructure/http/app-factory";
import * as httpAdaptersModule from "./infrastructure/http/product.controller";
import * as productRoutesModule from "./infrastructure/http/product.routes";
import { UuidIdGenerator } from "./infrastructure/id/uuid-id-generator";
import { DynamoProductRepository } from "./infrastructure/persistence/dynamodb/dynamo-product.repository";

interface ApplicationComposition {
  readonly readinessChecker: ReadinessChecker;
  readonly routers: Router[];
  readonly productRouter: Router;
}

/**
 * Raíz de composición del proceso.
 *
 * Aquí se cablean los adaptadores concretos para que dominio y aplicación no
 * conozcan Express ni AWS. La capa HTTP de productos se consume como pieza
 * completa: esta raíz no define su lógica ni sus rutas. El arranque no abre
 * conexiones: la disponibilidad de DynamoDB se comprueba cuando llega una
 * solicitud.
 */

function start(): void {
  const environment = loadEnvironment();
  const clients = resolveDynamoClients(environment);
  const tableName =
    clients.productsTableName || environment.productsTableName;
  const dynamoDbClient =
    clients.dynamoDbClient ?? clients.dynamoDBClient;
  const documentClient = clients.documentClient ?? clients.docClient;

  const readinessChecker: ReadinessChecker = new DynamoDbHealthChecker(
    dynamoDbClient,
    tableName,
  );
  const productRepository = new DynamoProductRepository(
    documentClient,
    tableName,
  );
  const productUseCases: ProductUseCases = new ProductService(
    productRepository,
    new UuidIdGenerator(),
  );
  const httpErrors = new ProductHttpErrorMapper();
  const httpHandlers = createHttpHandlers(productUseCases, httpErrors);
  const productRouter = resolveProductRouter(httpHandlers);

  const app = composeHttpApplication({
    readinessChecker,
    routers: [productRouter],
    productRouter,
  });

  const server = app.listen(environment.port, () => {
    console.log(
      `[http] API de productos escuchando en http://localhost:${environment.port}`,
    );
  });

  server.once("error", (error: Error) => {
    console.error("[http] El servidor HTTP no pudo iniciar.", error);
    process.exitCode = 1;
  });
}

function resolveDynamoClients(environment: Environment): DynamoDbClients {
  const exported = dynamoClientsModule as unknown as Record<string, unknown>;
  const factoryNames = [
    "createDynamoDbClients",
    "createDynamoDBClients",
    "createDynamoClients",
  ];

  for (const name of factoryNames) {
    const candidate = exported[name];

    if (typeof candidate === "function") {
      return (candidate as (settings: Environment) => DynamoDbClients)(
        environment,
      );
    }
  }

  if (typeof exported.default === "function") {
    return (exported.default as (settings: Environment) => DynamoDbClients)(
      environment,
    );
  }

  throw new Error(
    "No se encontró la fábrica de clientes DynamoDB en dynamodb-clients.ts.",
  );
}

/**
 * Construye el manejador HTTP de productos a partir de la pieza que la capa
 * de infraestructura expone. La raíz solo entrega los casos de uso y el
 * mapeador de errores; no conoce la lógica de cada operación.
 */
function createHttpHandlers(
  useCases: ProductUseCases,
  errors: ProductHttpErrorMapper,
): unknown {
  const exported = httpAdaptersModule as unknown as Record<string, unknown>;
  const HandlerType = Object.values(exported).find(
    (value) => typeof value === "function",
  ) as (new (...args: unknown[]) => unknown) | undefined;

  if (HandlerType === undefined) {
    throw new Error(
      "La capa HTTH de productos no expone un manejador instanciable.",
    );
  }

  return Reflect.construct(HandlerType, [useCases, errors]);
}

function resolveProductRouter(handlers: unknown): Router {
  const exported = productRoutesModule as unknown as Record<string, unknown>;
  const factoryNames = [
    "createProductRouter",
    "createProductsRouter",
    "createProductRoutes",
    "createProductsRoutes",
    "buildProductRouter",
  ];

  for (const name of factoryNames) {
    const candidate = exported[name];

    if (typeof candidate !== "function") {
      continue;
    }

    const router = (candidate as (value: unknown) => unknown)(handlers);

    if (isRouter(router)) {
      return router;
    }
  }

  const registrarNames = [
    "registerProductRoutes",
    "mountProductRoutes",
    "attachProductRoutes",
    "useProductRoutes",
  ];

  for (const name of registrarNames) {
    const candidate = exported[name];

    if (typeof candidate !== "function") {
      continue;
    }

    const router = Router();
    (candidate as (target: Router, value: unknown) => unknown)(
      router,
      handlers,
    );
    return router;
  }

  throw new Error(
    "No se encontró una fábrica de rutas de productos en product.routes.ts.",
  );
}

function composeHttpApplication(
  composition: ApplicationComposition,
): Express {
  const factory = createApp as unknown as (...args: unknown[]) => Express;
  const parameters = readParameterNames(factory);
  const options = buildFactoryOptions(composition);

  if (usesOptionsObject(parameters)) {
    return invokeFactory(factory, [options]);
  }

  const first = parameters[0] ?? "";
  const second = parameters[1] ?? "";

  if (/router|route/i.test(first)) {
    const routerArgument = /routers|routes/i.test(first)
      ? composition.routers
      : composition.productRouter;

    return invokeFactory(factory, [
      routerArgument,
      composition.readinessChecker,
    ]);
  }

  if (/check|health|readiness|dependency/i.test(first)) {
    const routerArgument = /routers|routes/i.test(second)
      ? composition.routers
      : composition.productRouter;

    return invokeFactory(factory, [
      composition.readinessChecker,
      routerArgument,
    ]);
  }

  return invokeFactory(factory, [options]);
}

function buildFactoryOptions(
  composition: ApplicationComposition,
): Record<string, unknown> {
  const { readinessChecker, routers, productRouter } = composition;

  const dependencies = {
    readinessChecker,
    healthChecker: readinessChecker,
    dependencyChecker: readinessChecker,
    productRouter,
    routers,
  };

  return {
    readinessChecker,
    healthChecker: readinessChecker,
    dependencyChecker: readinessChecker,
    dynamoDbHealthChecker: readinessChecker,
    checker: readinessChecker,
    readiness: readinessChecker,
    health: readinessChecker,
    routers,
    routes: routers,
    router: productRouter,
    productRouter,
    productsRouter: productRouter,
    apiRouter: productRouter,
    dependencies,
  };
}

function usesOptionsObject(parameters: string[]): boolean {
  if (parameters.length === 0) {
    return true;
  }

  const first = parameters[0];

  return (
    first.startsWith("{") ||
    first.startsWith("[") ||
    /(options|deps|dependencies|config|composition)/i.test(first)
  );
}

function readParameterNames(
  factory: (...args: unknown[]) => Express,
): string[] {
  const source = Function.prototype.toString.call(factory);
  const openParenthesis = source.indexOf("(");
  const closeParenthesis = source.indexOf(")", openParenthesis + 1);

  if (openParenthesis < 0 || closeParenthesis < 0) {
    return [];
  }

  return source
    .slice(openParenthesis + 1, closeParenthesis)
    .split(",")
    .map((parameter) => parameter.trim())
    .filter((parameter) => parameter.length > 0);
}

function invokeFactory(
  factory: (...args: unknown[]) => Express,
  args: unknown[],
): Express {
  return Reflect.apply(factory, undefined, args) as Express;
}

function isRouter(value: unknown): value is Router {
  return (
    typeof value === "function" &&
    typeof (value as unknown as { use?: unknown }).use === "function"
  );
}

try {
  start();
} catch (error) {
  console.error("[bootstrap] No se pudo iniciar la aplicación.", error);
  process.exitCode = 1;
}