// TODO(reto): archivo stubbeado; implementa los cuerpos.
import express, { type Express, type NextFunction, type Request, type Response, type Router } from "express";
import type { HealthResponse } from "../../application/health/health-response";
import type { ReadinessChecker } from "../../application/health/readiness-checker.port";
import { DependencyUnavailableError } from "../health/dependency-unavailable.error";

const DEFAULT_DEPENDENCY = "dynamodb";

function resolveDependency(result: unknown): string {
  throw new Error('TODO(reto): resolveDependency');
}

function isDependencyUnavailable(error: unknown): boolean {
  throw new Error('TODO(reto): isDependencyUnavailable');
}

async function handleHealth(
  readiness: ReadinessChecker,
  _request: Request,
  response: Response,
): Promise<void> {
  throw new Error('TODO(reto): handleHealth');
}

function handleNotFound(_request: Request, response: Response): void {
  throw new Error('TODO(reto): handleNotFound');
}

function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  throw new Error('TODO(reto): handleError');
}

export function createApp(
  readiness: ReadinessChecker,
  routers: Router[] = [],
): Express {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json());

  app.get("/health", (request, response) => {
    throw new Error('TODO(reto): get');
  });

  for (const router of routers) {
    app.use(router);
  }

  app.use(handleNotFound);
  app.use(handleError);

  return app;
}