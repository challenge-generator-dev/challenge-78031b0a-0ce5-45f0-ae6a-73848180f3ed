import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import type { AppEnvironment } from "../config/environment";

export const DEFAULT_AWS_REGION = "us-east-1";
export const DEFAULT_PRODUCTS_TABLE_NAME = "products";
export const DEFAULT_MAX_ATTEMPTS = 3;

const MIN_MAX_ATTEMPTS = 1;
const MAX_MAX_ATTEMPTS = 10;

/**
 * Configuración no secreta aceptada por la fábrica. Se admiten los nombres
 * usados por AppEnvironment y alias habituales para facilitar las pruebas.
 */
export interface DynamoDbConnectionSettings {
  readonly awsRegion?: string;
  readonly region?: string;
  readonly dynamoDbEndpoint?: string;
  readonly dynamoDBEndpoint?: string;
  readonly endpoint?: string;
  readonly productsTableName?: string;
  readonly tableName?: string;
  readonly maxAttempts?: number;
}

/**
 * Clientes y metadatos listos para inyectar en los adaptadores. Las credenciales
 * no forman parte de este contrato: las resuelve la cadena estándar del SDK.
 */
export interface DynamoDbClients {
  readonly dynamoDbClient: DynamoDBClient;
  readonly documentClient: DynamoDBDocumentClient;
  readonly dynamoDBClient: DynamoDBClient;
  readonly docClient: DynamoDBDocumentClient;
  readonly productsTableName: string;
  readonly tableName: string;
}

/**
 * Construye la configuración del SDK sin abrir conexiones ni validar servicios
 * remotos. La región, los reintentos y el endpoint local tienen valores por
 * defecto para que el proceso pueda arrancar aunque DynamoDB no esté disponible.
 */
export function resolveDynamoDbClientConfig(
  settings: DynamoDbConnectionSettings = {},
): DynamoDBClientConfig {
  const source = asSettings(settings);
  const region =
    firstText(source.awsRegion, source.region) ?? DEFAULT_AWS_REGION;
  const endpoint = firstText(
    source.dynamoDbEndpoint,
    source.dynamoDBEndpoint,
    source.endpoint,
  );
  const maxAttempts = resolveMaxAttempts(source.maxAttempts);

  const clientConfig: DynamoDBClientConfig = {
    region,
    maxAttempts,
  };

  if (endpoint !== undefined) {
    clientConfig.endpoint = endpoint;
  }

  return clientConfig;
}

export function createDynamoDbClient(
  settings: DynamoDbConnectionSettings = {},
): DynamoDBClient {
  return new DynamoDBClient(resolveDynamoDbClientConfig(settings));
}

export function createDynamoDbDocumentClient(
  client: DynamoDBClient,
): DynamoDBDocumentClient {
  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: false,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/**
 * Fábrica principal de la capa AWS. Devuelve alias de las mismas instancias para
 * que la composición pueda expresarse con los nombres del contrato sin crear
 * clientes duplicados ni pools innecesarios.
 */
export function createDynamoDbClients(
  settings: DynamoDbConnectionSettings = {},
): DynamoDbClients {
  const source = asSettings(settings);
  const dynamoDbClient = createDynamoDbClient(source);
  const documentClient = createDynamoDbDocumentClient(dynamoDbClient);
  const productsTableName =
    firstText(source.productsTableName, source.tableName) ??
    DEFAULT_PRODUCTS_TABLE_NAME;

  return Object.freeze({
    dynamoDbClient,
    documentClient,
    dynamoDBClient: dynamoDbClient,
    docClient: documentClient,
    productsTableName,
    tableName: productsTableName,
  });
}

/**
 * Adapta AppEnvironment sin acoplar el resto de la aplicación a la forma del
 * contenedor de clientes. El endpoint vacío se trata como ausente.
 */
export function createDynamoDbClientsFromEnvironment(
  environment: AppEnvironment,
): DynamoDbClients {
  return createDynamoDbClients({
    awsRegion: environment.awsRegion,
    productsTableName: environment.productsTableName,
    dynamoDbEndpoint: environment.dynamoDbEndpoint,
  });
}

export function resolveProductsTableName(
  settings: DynamoDbConnectionSettings = {},
): string {
  const source = asSettings(settings);
  return (
    firstText(source.productsTableName, source.tableName) ??
    DEFAULT_PRODUCTS_TABLE_NAME
  );
}

export function isDynamoDbClients(value: unknown): value is DynamoDbClients {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<DynamoDbClients>;
  return (
    isDynamoDbClient(candidate.dynamoDbClient) &&
    isDocumentClient(candidate.documentClient) &&
    typeof candidate.productsTableName === "string" &&
    candidate.productsTableName.length > 0
  );
}

function isDynamoDbClient(value: unknown): value is DynamoDBClient {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const candidate = value as { send?: unknown; destroy?: unknown };
  return (
    typeof candidate.send === "function" &&
    typeof candidate.destroy === "function"
  );
}

function isDocumentClient(value: unknown): value is DynamoDBDocumentClient {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const candidate = value as { send?: unknown; destroy?: unknown };
  return (
    typeof candidate.send === "function" &&
    typeof candidate.destroy === "function"
  );
}

function resolveMaxAttempts(value: unknown): number {
  const requestedAttempts =
    typeof value === "number" && Number.isFinite(value)
      ? Math.trunc(value)
      : DEFAULT_MAX_ATTEMPTS;

  return Number.isInteger(requestedAttempts) &&
    requestedAttempts >= MIN_MAX_ATTEMPTS &&
    requestedAttempts <= MAX_MAX_ATTEMPTS
    ? requestedAttempts
    : DEFAULT_MAX_ATTEMPTS;
}

function asSettings(value: unknown): DynamoDbConnectionSettings {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  return value as DynamoDbConnectionSettings;
}

/**
 * Devuelve el primer texto no vacío. La comprobación de tipo ocurre antes de
 * invocar trim para no tratar el objeto de configuración como si fuera string.
 */
function firstText(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value !== "string") {
      continue;
    }

    const normalized = value.trim();
    if (normalized.length > 0) {
      return normalized;
    }
  }

  return undefined;
}

export const createDynamoDBClients = createDynamoDbClients;
export const createDynamoClients = createDynamoDbClients;
export const buildDynamoDbClients = createDynamoDbClients;
export const createClients = createDynamoDbClients;

export type DynamoDBClients = DynamoDbClients;
export type DynamoClients = DynamoDbClients;

export default createDynamoDbClients;