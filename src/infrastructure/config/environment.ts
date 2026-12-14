import { URL } from "node:url";

import { config as configureDotenv } from "dotenv";

/**
 * Configuración no secreta de la aplicación.
 *
 * Las credenciales de AWS no forman parte de este contrato: el SDK las resuelve
 * mediante su cadena estándar de proveedores. Los valores ausentes o inválidos
 * reciben un valor local seguro para que el proceso pueda arrancar y quede
 * escuchando aunque DynamoDB todavía no esté disponible.
 */
export interface AppEnvironment {
  readonly port: number;
  readonly awsRegion: string;
  readonly productsTableName: string;
  readonly dynamoDbEndpoint?: string;
}

export type Environment = AppEnvironment;
export type EnvironmentConfig = AppEnvironment;
export type AppConfig = AppEnvironment;

export interface EnvironmentLoadOptions {
  readonly env?: NodeJS.ProcessEnv;
  readonly dotenvPath?: string;
  readonly loadDotenv?: boolean;
}

export const DEFAULT_PORT = 3000;
export const DEFAULT_AWS_REGION = "us-east-1";
export const DEFAULT_PRODUCTS_TABLE_NAME = "products";

export const DEFAULT_ENVIRONMENT = Object.freeze({
  port: DEFAULT_PORT,
  awsRegion: DEFAULT_AWS_REGION,
  productsTableName: DEFAULT_PRODUCTS_TABLE_NAME,
});

export function loadEnvironment(env?: NodeJS.ProcessEnv): AppEnvironment;
export function loadEnvironment(options?: EnvironmentLoadOptions): AppEnvironment;
export function loadEnvironment(
  sourceOrOptions: NodeJS.ProcessEnv | EnvironmentLoadOptions = process.env,
): AppEnvironment {
  const options: EnvironmentLoadOptions = isEnvironmentLoadOptions(sourceOrOptions)
    ? sourceOrOptions
    : { env: sourceOrOptions };

  if (options.loadDotenv !== false) {
    loadDotenvFile(options.dotenvPath);
  }

  const source = options.env ?? process.env;
  const dynamoDbEndpoint = readEndpoint(source.DYNAMODB_ENDPOINT);

  const environment: AppEnvironment = {
    port: readPort(source.PORT),
    awsRegion: readAwsRegion(source.AWS_REGION),
    productsTableName: readTableName(source.PRODUCTS_TABLE_NAME),
    ...(dynamoDbEndpoint !== undefined ? { dynamoDbEndpoint } : {}),
  };

  return Object.freeze(environment);
}

function isEnvironmentLoadOptions(
  value: NodeJS.ProcessEnv | EnvironmentLoadOptions,
): value is EnvironmentLoadOptions {
  return (
    Object.prototype.hasOwnProperty.call(value, "env") ||
    Object.prototype.hasOwnProperty.call(value, "dotenvPath") ||
    Object.prototype.hasOwnProperty.call(value, "loadDotenv")
  );
}

function loadDotenvFile(path?: string): void {
  try {
    if (path === undefined) {
      configureDotenv();
    } else {
      configureDotenv({ path });
    }
  } catch {
    // Un archivo .env ausente o ilegible no debe impedir el arranque: las
    // variables del proceso y los valores locales por defecto siguen vigentes.
  }
}

function readPort(rawValue: string | undefined): number {
  const value = normalize(rawValue);

  if (value === undefined || !/^\d{1,5}$/.test(value)) {
    return DEFAULT_PORT;
  }

  const port = Number(value);
  return Number.isInteger(port) && port >= 1 && port <= 65_535
    ? port
    : DEFAULT_PORT;
}

function readAwsRegion(rawValue: string | undefined): string {
  const value = normalize(rawValue);

  if (
    value === undefined ||
    value.length > 64 ||
    !/^[a-z0-9-]+$/i.test(value)
  ) {
    return DEFAULT_AWS_REGION;
  }

  return value;
}

function readTableName(rawValue: string | undefined): string {
  const value = normalize(rawValue);

  if (value === undefined || !/^[a-zA-Z0-9_.-]{3,255}$/.test(value)) {
    return DEFAULT_PRODUCTS_TABLE_NAME;
  }

  return value;
}

function readEndpoint(rawValue: string | undefined): string | undefined {
  const value = normalize(rawValue);

  if (value === undefined) {
    return undefined;
  }

  try {
    const endpoint = new URL(value);

    if (endpoint.protocol !== "http:" && endpoint.protocol !== "https:") {
      return undefined;
    }

    return value;
  } catch {
    return undefined;
  }
}

function normalize(value: string | undefined): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

export const loadConfig = loadEnvironment;
export const readEnvironment = loadEnvironment;
export const validateEnvironment = loadEnvironment;

export const environment: AppEnvironment = loadEnvironment();
export const config: AppEnvironment = environment;

export default environment;