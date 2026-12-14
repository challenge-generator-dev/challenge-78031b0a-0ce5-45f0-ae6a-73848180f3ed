// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";
import type { Product } from "../../../domain/products/product";
import type { ProductRepository } from "../../../domain/products/product-repository.port";
import { ProductRepositoryUnavailableError } from "../../../application/products/product-repository-unavailable.error";

interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

function toItem(product: Product): ProductItem {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
  };
}

function toProduct(item: Record<string, unknown> | undefined): Product | null {
  if (!item || typeof item.id !== "string") {
    return null;
  }

  return {
    id: item.id,
    name: typeof item.name === "string" ? item.name : "",
    description: typeof item.description === "string" ? item.description : "",
    price: typeof item.price === "number" ? item.price : 0,
    stock: typeof item.stock === "number" ? item.stock : 0,
  };
}

function isConditionalCheckFailed(error: unknown): boolean {
  return (
    error instanceof Error && error.name === "ConditionalCheckFailedException"
  );
}

function unavailable(
  message: string,
  cause: unknown,
): ProductRepositoryUnavailableError {
  return new ProductRepositoryUnavailableError(message, { cause });
}

export class DynamoProductRepository implements ProductRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
  ) {}

  async create(product: Product): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async save(product: Product): Promise<void> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  update(product: Product): Promise<boolean>;
  update(product: Product): Promise<void>;
  async update(product: Product): Promise<any> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}