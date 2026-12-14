import request from "supertest";
import {
  DescribeTableCommand,
  type DynamoDBClient,
} from "@aws-sdk/client-dynamodb";
import { createApp } from "../infrastructure/http/app-factory";
import { DynamoDbHealthChecker } from "../infrastructure/health/dynamodb-health.checker";
import { DependencyUnavailableError } from "../infrastructure/health/dependency-unavailable.error";
import type { ReadinessChecker } from "../application/health/readiness-checker.port";

function readinessWith(check: () => Promise<unknown>): ReadinessChecker {
  return { check } as unknown as ReadinessChecker;
}

function dynamoClientWith(send: jest.Mock): DynamoDBClient {
  return { send } as unknown as DynamoDBClient;
}

describe("createApp", () => {
  it("reporta salud cuando la dependencia está disponible", async () => {
    const app = createApp(readinessWith(async () => undefined));

    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", dependency: "dynamodb" });
  });

  it("reporta indisponibilidad sin filtrar detalles", async () => {
    const sdkError = new Error(
      "connect ETIMEDOUT https://dynamodb.us-east-1.amazonaws.com",
    );
    const checker = new DynamoDbHealthChecker(
      dynamoClientWith(jest.fn().mockRejectedValue(sdkError)),
      "products",
    );
    const app = createApp(checker);

    const response = await request(app).get("/health");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({
      status: "unavailable",
      dependency: "dynamodb",
    });
    expect(JSON.stringify(response.body)).not.toContain("ETIMEDOUT");
    expect(JSON.stringify(response.body)).not.toContain("amazonaws");
  });

  it("responde 404 para rutas no registradas", async () => {
    const app = createApp(readinessWith(async () => undefined));

    const response = await request(app).get("/ruta-inexistente");

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({
      code: "NOT_FOUND",
      message: expect.any(String),
    });
  });

  it("contiene errores no controlados", async () => {
    const check = jest
      .fn()
      .mockRejectedValueOnce(new Error("fallo interno con stack sensible"))
      .mockResolvedValueOnce(undefined);
    const app = createApp(readinessWith(check));

    const failure = await request(app).get("/health");

    expect(failure.status).toBe(500);
    expect(JSON.stringify(failure.body)).not.toContain("fallo interno");
    expect(JSON.stringify(failure.body)).not.toContain("stack");

    const recovery = await request(app).get("/health");

    expect(recovery.status).toBe(200);
  });
});

describe("DynamoDbHealthChecker", () => {
  it("acepta una tabla activa", async () => {
    const send = jest.fn().mockResolvedValue({
      Table: { TableStatus: "ACTIVE" },
    });
    const checker = new DynamoDbHealthChecker(
      dynamoClientWith(send),
      "products",
    );

    await checker.check();

    const command = send.mock.calls[0][0] as DescribeTableCommand;
    expect(command).toBeInstanceOf(DescribeTableCommand);
    expect(command.input).toEqual({ TableName: "products" });
  });

  it("rechaza una tabla que aún no está activa", async () => {
    for (const tableStatus of ["CREATING", "UPDATING"]) {
      const send = jest.fn().mockResolvedValue({
        Table: { TableStatus: tableStatus },
      });
      const checker = new DynamoDbHealthChecker(
        dynamoClientWith(send),
        "products",
      );

      await expect(checker.check()).rejects.toBeInstanceOf(
        DependencyUnavailableError,
      );
    }
  });

  it("traduce una tabla inexistente en indisponibilidad", async () => {
    const sdkError = Object.assign(new Error("Requested resource not found"), {
      name: "ResourceNotFoundException",
    });
    const send = jest.fn().mockRejectedValue(sdkError);
    const checker = new DynamoDbHealthChecker(
      dynamoClientWith(send),
      "products",
    );

    const error = await checker.check().then(
      () => null,
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(DependencyUnavailableError);
    expect(error).not.toBe(sdkError);
  });

  it("traduce un fallo del SDK en indisponibilidad", async () => {
    const sdkError = Object.assign(new Error("Rate exceeded"), {
      name: "ThrottlingException",
    });
    const send = jest.fn().mockRejectedValue(sdkError);
    const checker = new DynamoDbHealthChecker(
      dynamoClientWith(send),
      "products",
    );

    const error = await checker.check().then(
      () => null,
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(DependencyUnavailableError);
    expect((error as { cause?: unknown }).cause).toBe(sdkError);
  });
});