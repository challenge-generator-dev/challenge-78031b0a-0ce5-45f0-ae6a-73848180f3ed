// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  hasProductChanges,
  mergeProductChanges,
  normalizeProductName,
  validateNewProduct,
  validateProductChanges,
  type NewProduct,
  type Product,
  type ProductChanges,
} from "../../domain/products/product";
import {
  DuplicateProductNameError,
  InvalidProductError,
  ProductNotFoundError,
} from "../../domain/products/product.errors";
import type { ProductRepository } from "../../domain/products/product-repository.port";
import type { IdGenerator } from "../shared/id-generator.port";
import type { ProductUseCases } from "./product-use-cases.port";

function normalizeStoredName(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

function isProductRepository(value: unknown): value is ProductRepository {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const candidate = value as Partial<ProductRepository>;
  return (
    typeof candidate.create === "function" &&
    typeof candidate.findAll === "function" &&
    typeof candidate.findById === "function"
  );
}

export class ProductService implements ProductUseCases {
  private readonly repository: ProductRepository;
  private readonly idGenerator: IdGenerator;

  constructor(repository: ProductRepository, idGenerator: IdGenerator);
  constructor(idGenerator: IdGenerator, repository: ProductRepository);
  constructor(
    first: ProductRepository | IdGenerator,
    second: ProductRepository | IdGenerator,
  ) {
    if (isProductRepository(first)) {
      this.repository = first;
      this.idGenerator = second as IdGenerator;
      return;
    }

    this.repository = second as ProductRepository;
    this.idGenerator = first as IdGenerator;
  }

  async create(input: NewProduct): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async update(id: string, changes: ProductChanges): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async createProduct(input: NewProduct): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async listProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProduct(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProduct');
  }

  async updateProduct(id: string, changes: ProductChanges): Promise<Product> {
    throw new Error('TODO(reto): updateProduct');
  }

  async deleteProduct(id: string): Promise<void> {
    throw new Error('TODO(reto): deleteProduct');
  }

  private async ensureUniqueName(
    name: string,
    excludedProductId?: string,
  ): Promise<void> {
    throw new Error('TODO(reto): ensureUniqueName');
  }
}