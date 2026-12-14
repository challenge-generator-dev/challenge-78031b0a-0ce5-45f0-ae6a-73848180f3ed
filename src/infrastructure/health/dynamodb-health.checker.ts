// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DescribeTableCommand,
  type DescribeTableCommandOutput,
  type DynamoDBClient,
} from "@aws-sdk/client-dynamodb";
import type { ReadinessChecker } from "../../application/health/readiness-checker.port";
import { DependencyUnavailableError } from "./dependency-unavailable.error";

type DependencyUnavailableErrorConstructor = new (...args: unknown[]) => Error;

function createDependencyUnavailableError(
  message: string,
  cause: unknown,
): DependencyUnavailableError {
  const ErrorConstructor =
    DependencyUnavailableError as unknown as DependencyUnavailableErrorConstructor;

  let error: Error;
  try {
    error = new ErrorConstructor(message, { cause });
  } catch {
    error = new ErrorConstructor(message);
  }

  Object.defineProperty(error, "cause", {
    configurable: true,
    enumerable: false,
    writable: true,
    value: cause,
  });

  return error as DependencyUnavailableError;
}

export class DynamoDbHealthChecker implements ReadinessChecker {
  readonly dependency = "dynamodb";
  readonly name = "dynamodb";

  constructor(
    private readonly client: DynamoDBClient,
    private readonly tableName: string,
  ) {}

  async check(): Promise<any> {
    throw new Error('TODO(reto): check');
  }

  async checkReadiness(): Promise<any> {
    throw new Error('TODO(reto): checkReadiness');
  }
}

export { DynamoDbHealthChecker as DynamoDBHealthChecker };