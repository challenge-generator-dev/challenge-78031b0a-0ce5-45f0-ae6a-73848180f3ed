# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/http/app-factory.ts` — La pieza p1 (configuración de Express y middleware transversal, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/health/dynamodb-health.checker.ts` — La pieza p2 (verificación aislada de una dependencia DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/products/product.service.ts` — La pieza p3 (reglas de negocio y validación de un CRUD, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts` — La pieza p4 (persistencia CRUD y mapeo de DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product.controller.ts` — La pieza p5 (adaptación REST de casos de uso, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/http/product-http-error.mapper.ts` — La pieza p6 (mapeo seguro de errores y diseño de unidades comprobables con Jest, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `GET /health`
  - `POST /products`
  - `GET /products`
  - `GET /products/{id}`
  - `PUT /products/{id}`
  - `DELETE /products/{id}`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/acceptance/f2.test.ts` — `ProductRepository.save`: Se invoca `save` sobre `ProductRepository`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/acceptance/f2.test.ts` — `ProductRepository.list`: Se invoca `list` sobre `ProductRepository`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c1-1)

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de la estructura básica — objetivo: Establecer el entorno de desarrollo y crear la estructura básica del proyecto con Express y DynamoDB. — entregable (NO resolver): Proyecto configurado con Express y DynamoDB, y estructura básica creada.
- Fase 2: Implementación de la lógica de negocio para las operaciones CRUD — objetivo: Implementar la lógica de negocio para las operaciones de creación, lectura, actualización y eliminación de productos. — entregable (NO resolver): Lógica de negocio implementada para las operaciones CRUD, con manejo de errores y validaciones.
- Fase 3: Cobertura de pruebas unitarias con Jest — objetivo: Cubrir las operaciones CRUD con pruebas unitarias utilizando Jest. — entregable (NO resolver): Pruebas unitarias implementadas para las operaciones CRUD, cubriendo casos felices y casos borde.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@types/supertest": "7.2.1",
    "dotenv": "18.0.10",
    "express": "4.22.3",
    "supertest": "7.3.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/products/product.ts ===
/**
 * Modelo del catálogo de productos.
 *
 * Este módulo pertenece al dominio: no conoce Express, DynamoDB ni variables de
 * entorno. Las interfaces describen el contrato público de la API y las
 * funciones auxiliares concentran las reglas que deben cumplirse tanto al crear
 * como al actualizar un producto. Los adaptadores de entrada y salida trabajan
 * con copias de estos objetos en lugar de mutar el estado recibido.
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface NewProduct {
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface ProductChanges {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}

/**
 * Describe un problema de validación sin acoplarlo a un framework HTTP.
 * La capa de aplicación decide si lo convierte en una respuesta 400.
 */
export interface ProductValidationIssue {
  field: string;
  message: string;
  value?: unknown;
}

export const PRODUCT_RULES = Object.freeze({
  nameMinLength: 1,
  nameMaxLength: 120,
  descriptionMaxLength: 1000,
  minimumPrice: 0.01,
  minimumStock: 0,
});

/**
 * La comparación de nombres ignora mayúsculas, espacios repetidos y espacios
 * en los extremos. Así "  Teclado   Mecánico " y "teclado mecánico" representan
 * el mismo nombre a efectos de unicidad.
 */
export function normalizeProductName(name: string): string {
  if (typeof name !== "string") {
    return "";
  }

  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

export function hasProductChanges(changes: ProductChanges): boolean {
  if (changes === null || typeof changes !== "object") {
    return false;
  }

  return Object.values(changes).some((value) => value !== undefined);
}

export function validateNewProduct(input: NewProduct): ProductValidationIssue[] {
  if (input === null || typeof input !== "object") {
    return [
      {
        field: "product",
        message: "El cuerpo de la solicitud debe ser un objeto de producto.",
      },
    ];
  }

  const issues: ProductValidationIssue[] = [];
  validateName(input.name, issues);
  validateDescription(input.description, issues);
  validatePrice(input.price, issues);
  validateStock(input.stock, issues);
  return issues;
}

export function validateProductChanges(
  changes: ProductChanges,
): ProductValidationIssue[] {
  if (changes === null || typeof changes !== "object") {
    return [
      {
        field: "product",
        message: "Los cambios deben enviarse como un objeto.",
      },
    ];
  }

  const issues: ProductValidationIssue[] = [];

  if (!hasProductChanges(changes)) {
    issues.push({
      field: "product",
      message: "La actualización debe incluir al menos un campo modificable.",
    });
    return issues;
  }

  if (changes.name !== undefined) {
    validateName(changes.name, issues);
  }

  if (changes.description !== undefined) {
    validateDescription(changes.description, issues);
  }

  if (changes.price !== undefined) {
    validatePrice(changes.price, issues);
  }

  if (changes.stock !== undefined) {
    validateStock(changes.stock, issues);
  }

  return issues;
}

/**
 * Construye la nueva versión del agregado conservando su identidad. El objeto
 * recibido nunca se modifica, lo que simplifica las pruebas y evita efectos
 * colaterales cuando un caso de uso falla después de validar.
 */
export function mergeProductChanges(
  current: Product,
  changes: ProductChanges,
): Product {
  return {
    id: current.id,
    name: changes.name !== undefined ? changes.name : current.name,
    description:
      changes.description !== undefined
        ? changes.description
        : current.description,
    price: changes.price !== undefined ? changes.price : current.price,
    stock: changes.stock !== undefined ? changes.stock : current.stock,
  };
}

function validateName(name: unknown, issues: ProductValidationIssue[]): void {
  if (typeof name !== "string") {
    issues.push({
      field: "name",
      message: "El nombre es obligatorio y debe ser texto.",
      value: name,
    });
    return;
  }

  const normalized = normalizeProductName(name);

  if (normalized.length < PRODUCT_RULES.nameMinLength) {
    issues.push({
      field: "name",
      message: "El nombre no puede estar vacío.",
      value: name,
    });
  }

  if (normalized.length > PRODUCT_RULES.nameMaxLength) {
    issues.push({
      field: "name",
      message: `El nombre no puede superar ${PRODUCT_RULES.nameMaxLength} caracteres.`,
      value: name,
    });
  }
}

function validateDescription(
  description: unknown,
  issues: ProductValidationIssue[],
): void {
  if (typeof description !== "string") {
    issues.push({
      field: "description",
      message: "La descripción es obligatoria y debe ser texto.",
      value: description,
    });
    return;
  }

  if (description.length > PRODUCT_RULES.descriptionMaxLength) {
    issues.push({
      field: "description",
      message: `La descripción no puede superar ${PRODUCT_RULES.descriptionMaxLength} caracteres.`,
      value: description,
    });
  }
}

function validatePrice(price: unknown, issues: ProductValidationIssue[]): void {
  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < PRODUCT_RULES.minimumPrice
  ) {
    issues.push({
      field: "price",
      message: "El precio debe ser un número finito mayor que cero.",
      value: price,
    });
  }
}

function validateStock(stock: unknown, issues: ProductValidationIssue[]): void {
  if (
    typeof stock !== "number" ||
    !Number.isInteger(stock) ||
    stock < PRODUCT_RULES.minimumStock
  ) {
    issues.push({
      field: "stock",
      message: "El stock debe ser un número entero mayor o igual que cero.",
      value: stock,
    });
  }
}

// === ARCHIVO: src/domain/products/product.errors.ts ===
import { ProductValidationIssue } from "./product";

/**
 * Jerarquía de errores de dominio para el catálogo.
 *
 * Las capas externas no necesitan interpretar mensajes para reaccionar: cada
 * error expone un código estable y los datos relevantes del conflicto. El
 * adaptador HTTP puede traducirlos a 400, 404 o 409 sin conocer reglas de
 * negocio, y las pruebas pueden afirmar sobre el tipo de error.
 */

export interface ProductDomainErrorOptions {
  cause?: unknown;
}

export class ProductDomainError extends Error {
  readonly code: string;

  constructor(
    code: string,
    message: string,
    options: ProductDomainErrorOptions = {},
  ) {
    super(
      message,
      options.cause !== undefined ? { cause: options.cause } : undefined,
    );

    this.name = new.target.name;
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class InvalidProductError extends ProductDomainError {
  readonly issues: readonly ProductValidationIssue[];

  constructor(
    issues: readonly ProductValidationIssue[] | string,
    message = "Los datos del producto no son válidos.",
  ) {
    const normalizedIssues: readonly ProductValidationIssue[] =
      typeof issues === "string"
        ? [{ field: "product", message: issues }]
        : [...issues];

    super("INVALID_PRODUCT", message);
    this.issues = normalizedIssues;
  }
}

export class ProductNotFoundError extends ProductDomainError {
  readonly productId: string;

  constructor(productId: string) {
    super(
      "PRODUCT_NOT_FOUND",
      `No existe un producto con el identificador "${productId}".`,
    );
    this.productId = productId;
  }
}

export class ProductAlreadyExistsError extends ProductDomainError {
  readonly productId: string;

  constructor(productId: string) {
    super(
      "PRODUCT_ALREADY_EXISTS",
      `Ya existe un producto con el identificador "${productId}".`,
    );
    this.productId = productId;
  }
}

export class DuplicateProductNameError extends ProductDomainError {
  readonly productName: string;

  constructor(productName: string) {
    super(
      "DUPLICATE_PRODUCT_NAME",
      `Ya existe un producto con el nombre "${productName}".`,
    );
    this.productName = productName;
  }
}

export class EmptyProductChangesError extends ProductDomainError {
  constructor() {
    super(
      "EMPTY_PRODUCT_CHANGES",
      "La actualización debe incluir al menos un campo modificable.",
    );
  }
}

export function isProductDomainError(
  error: unknown,
): error is ProductDomainError {
  return error instanceof ProductDomainError;
}

/**
 * Alias de vocabulario para consumidores que nombran la validación desde la
 * perspectiva del caso de uso. Se conserva una sola implementación para que
 * los instanceof y el código público permanezcan estables.
 */
export {
  InvalidProductError as ProductValidationError,
  DuplicateProductNameError as ProductNameAlreadyExistsError,
};

// === ARCHIVO: src/domain/products/product-repository.port.ts ===
import { Product } from "./product";

/**
 * Puerto de salida para la persistencia de productos.
 *
 * La capa de aplicación depende únicamente de esta interfaz. Un adaptador
 * DynamoDB, una implementación en memoria para pruebas o cualquier otro
 * mecanismo de almacenamiento puede satisfacerla sin cambiar los casos de uso.
 *
 * Convenciones del contrato:
 * - `findById` devuelve null cuando el identificador no existe.
 * - `findAll` devuelve una colección vacía cuando no hay productos.
 * - `create`, `update` y `delete` completan su trabajo o lanzan un error; no
 *   devuelven banderas que obliguen al llamador a interpretar estados parciales.
 * - Los adaptadores traducen sus fallos de infraestructura a
 *   ProductRepositoryUnavailableError para no filtrar detalles del SDK.
 */
export interface ProductRepository {
  /**
   * Persiste un producto nuevo. La escritura debe ser condicionada a que el
   * identificador no exista previamente para evitar sobrescrituras silenciosas.
   */
  create(product: Product): Promise<void>;

  /**
   * Recupera un producto por su clave primaria, o null si no existe.
   */
  findById(id: string): Promise<Product | null>;

  /**
   * Recupera todos los productos visibles en el catálogo. La capa de aplicación
   * puede usarlo para listados y para aplicar reglas de unicidad de nombre sin
   * acoplarse a una consulta propietaria del motor de persistencia.
   */
  findAll(): Promise<Product[]>;

  /**
   * Reemplaza los datos modificables de un producto existente. La escritura
   * debe exigir que el identificador exista para no convertir una actualización
   * en una creación accidental.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina el producto identificado por id. La operación debe ser segura de
   * razonar en pruebas: si el elemento ya no existe, el caso de uso habrá
   * comprobado previamente la existencia o tratará el conflicto de forma
   * explícita.
   */
  delete(id: string): Promise<void>;
}

/**
 * Nombre alternativo útil en documentación y en pruebas que describen el
 * repositorio como un almacén del agregado Product.
 */
export type ProductRepositoryPort = ProductRepository;

// === ARCHIVO: src/application/products/product-use-cases.port.ts ===
import {
  NewProduct,
  Product,
  ProductChanges,
} from "../../domain/products/product";

/**
 * Puerto de entrada de la aplicación para el catálogo de productos.
 *
 * Los adaptadores HTTP dependen de este contrato y no de una implementación
 * concreta. Cada método representa una intención completa del usuario: valida
 * la entrada, coordina el repositorio y devuelve el estado resultante. Los
 * errores de negocio se propagan como errores de dominio; el adaptador de
 * entrada decide su representación HTTP.
 */
export interface ProductUseCases {
  /**
   * Registra un producto nuevo, genera su identificador y garantiza que no se
   * duplique el nombre normalizado dentro del catálogo.
   */
  createProduct(input: NewProduct): Promise<Product>;

  /**
   * Devuelve el catálogo completo. Una tienda sin productos produce una lista
   * vacía, no un error.
   */
  listProducts(): Promise<Product[]>;

  /**
   * Obtiene un producto por su identificador. Si no existe, el caso de uso debe
   * lanzar ProductNotFoundError en lugar de devolver null al adaptador HTTP.
   */
  getProduct(id: string): Promise<Product>;

  /**
   * Aplica cambios parciales sobre un producto existente y devuelve la versión
   * actualizada. La operación valida los campos presentes y comprueba tanto la
   * existencia del producto como los conflictos de nombre.
   */
  updateProduct(id: string, changes: ProductChanges): Promise<Product>;

  /**
   * Elimina un producto existente. Una finalización correcta no necesita cuerpo
   * de respuesta y se traduce naturalmente en HTTP 204.
   */
  deleteProduct(id: string): Promise<void>;
}

/**
 * Alias que facilita nombrar el contrato desde la capa de infraestructura sin
 * introducir una segunda definición que pueda divergir con el tiempo.
 */
export type ProductApplicationPort = ProductUseCases;

// === ARCHIVO: src/application/shared/id-generator.port.ts ===
/**
 * Puerto de salida para la generación de identificadores.
 *
 * Los casos de uso no deben depender de randomUUID, de una secuencia de base de
 * datos ni de un formato concreto. Externalizar esta decisión permite que las
 * pruebas inyecten identificadores deterministas y que producción utilice UUID
 * sin cambiar la lógica de negocio.
 */
export interface IdGenerator {
  /**
   * Genera un identificador nuevo, no vacío y suficientemente único para el
   * espacio de productos. El llamador no debe interpretar su estructura.
   */
  generate(): string;
}

export type IdGeneratorFactory = () => IdGenerator;

/**
 * Validación defensiva para adaptadores que reciben un generador externo. Un
 * identificador en blanco produciría claves inválidas y errores difíciles de
 * diagnosticar en persistencia, por lo que se rechaza en la frontera.
 */
export function assertValidGeneratedId(id: string): string {
  if (typeof id !== "string" || id.trim().length === 0) {
    throw new Error("El generador de identificadores produjo un valor vacío.");
  }

  return id;
}

/**
 * Pequeña utilidad para pruebas y composición que necesitan fijar el siguiente
 * identificador sin introducir estado global. Cada llamada avanza la secuencia
 * y el prefijo facilita leer los escenarios de aceptación.
 */
export function createSequentialIdGenerator(
  prefix = "product",
  startAt = 1,
): IdGenerator {
  let sequence = startAt;

  return {
    generate(): string {
      const id = `${prefix}-${sequence}`;
      sequence += 1;
      return id;
    },
  };
}

// === ARCHIVO: src/application/products/product-repository-unavailable.error.ts ===
/**
 * Error de aplicación que representa una falla de disponibilidad del almacén.
 *
 * Los adaptadores de persistencia capturan los errores del SDK y lanzan este
 * tipo en la frontera. De esta forma los casos de uso y el mapeador HTTP no
 * importan clases de AWS, no exponen endpoints ni nombres de tablas y pueden
 * responder de manera uniforme.
 */

export const PRODUCT_REPOSITORY_UNAVAILABLE_CODE =
  "PRODUCT_REPOSITORY_UNAVAILABLE";

export type ProductRepositoryOperation =
  | "create"
  | "findById"
  | "findAll"
  | "update"
  | "delete"
  | "health"
  | "unknown";

export interface ProductRepositoryUnavailableOptions {
  cause?: unknown;
  operation?: ProductRepositoryOperation;
  details?: Readonly<Record<string, unknown>>;
}

const KNOWN_OPERATIONS: readonly ProductRepositoryOperation[] = [
  "create",
  "findById",
  "findAll",
  "update",
  "delete",
  "health",
  "unknown",
];

export class ProductRepositoryUnavailableError extends Error {
  readonly code = PRODUCT_REPOSITORY_UNAVAILABLE_CODE;
  readonly operation: ProductRepositoryOperation;
  readonly details?: Readonly<Record<string, unknown>>;

  constructor(
    operation: ProductRepositoryOperation,
    options?: ProductRepositoryUnavailableOptions,
  );
  constructor(
    message: string,
    options?: ProductRepositoryUnavailableOptions,
  );
  constructor(
    operationOrMessage: string,
    optionsOrCause: ProductRepositoryUnavailableOptions | unknown = {},
  ) {
    const options = normalizeOptions(optionsOrCause);
    const isOperation = (
      KNOWN_OPERATIONS as readonly string[]
    ).includes(operationOrMessage);
    const operation: ProductRepositoryOperation = isOperation
      ? (operationOrMessage as ProductRepositoryOperation)
      : (options.operation ?? "unknown");
    const message = isOperation
      ? buildOperationMessage(operation)
      : operationOrMessage;

    super(
      message,
      options.cause !== undefined ? { cause: options.cause } : undefined,
    );

    this.name = new.target.name;
    this.operation = operation;
    this.details = options.details;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Contexto seguro para logs estructurados: nunca incluye el error original
   * serializado porque podría contener datos de configuración del SDK.
   */
  toLogContext(): Readonly<Record<string, unknown>> {
    return {
      code: this.code,
      operation: this.operation,
      details: this.details ?? {},
    };
  }
}

export function isProductRepositoryUnavailableError(
  error: unknown,
): error is ProductRepositoryUnavailableError {
  return error instanceof ProductRepositoryUnavailableError;
}

function normalizeOptions(value: unknown): ProductRepositoryUnavailableOptions {
  if (value instanceof Error) {
    return { cause: value };
  }

  if (value !== null && typeof value === "object") {
    return value as ProductRepositoryUnavailableOptions;
  }

  return {};
}

function buildOperationMessage(operation: ProductRepositoryOperation): string {
  if (operation === "unknown") {
    return "El repositorio de productos no está disponible.";
  }

  return `El repositorio de productos no está disponible durante la operación "${operation}".`;
}

// === ARCHIVO: src/infrastructure/http/app-factory.ts ===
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

// === ARCHIVO: src/infrastructure/health/dynamodb-health.checker.ts ===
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

// === ARCHIVO: src/application/products/product.service.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts ===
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

// === ARCHIVO: src/infrastructure/http/product.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { HttpErrorMapper } from "../../application/http/http-error-mapper.port";
import type { HttpErrorResponse } from "../../application/http/http-error-response";
import type { HttpRequest } from "../../application/http/http-request";
import type { HttpResponse } from "../../application/http/http-response";
import type { ProductUseCases } from "../../application/products/product-use-cases.port";
import { InvalidProductError } from "../../domain/products/product.errors";
import type {
  NewProduct,
  ProductChanges,
} from "../../domain/products/product";

const MAX_PRODUCT_ID_LENGTH = 200;

interface ResponseLike {
  status?: (statusCode: number) => unknown;
  statusCode?: number;
  body?: unknown;
  json?: (payload: unknown) => unknown;
  send?: (payload?: unknown) => unknown;
  end?: () => unknown;
}

/**
 * Adaptador de entrada HTTP para el catálogo.
 *
 * El controlador no conoce Express ni valida reglas de negocio: extrae datos
 * del contrato HTTP, delega en los casos de uso y entrega los errores al puerto
 * de mapeo. Las funciones de escritura admiten tanto respuestas Express como
 * dobles sencillos usados en las pruebas.
 */
export class ProductController {
  constructor(
    private readonly useCases: ProductUseCases,
    private readonly errors: HttpErrorMapper,
  ) {}

  async create(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async getById(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async list(_req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async update(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async delete(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private respondWithError(res: HttpResponse, error: unknown): void {
    throw new Error('TODO(reto): respondWithError');
  }
}

function readRequestBody(request: HttpRequest): unknown {
  const source = request as unknown as { body?: unknown };
  return source.body;
}

function readRouteValue(request: HttpRequest, name: string): unknown {
  const source = request as unknown as {
    params?: Record<string, unknown>;
    pathParams?: Record<string, unknown>;
    pathParameters?: Record<string, unknown>;
    param?: (parameterName: string) => unknown;
    [key: string]: unknown;
  };

  const containers = [
    source.params,
    source.pathParams,
    source.pathParameters,
  ];

  for (const container of containers) {
    if (
      container !== null &&
      typeof container === "object" &&
      name in container
    ) {
      return container[name];
    }
  }

  if (typeof source.param === "function") {
    const value = source.param(name);
    if (value !== undefined) {
      return value;
    }
  }

  return source[name];
}

function extractProductId(request: HttpRequest): string | null {
  const rawId = readRouteValue(request, "id");

  if (typeof rawId !== "string") {
    return null;
  }

  const id = rawId.trim();

  if (
    id.length === 0 ||
    id.length > MAX_PRODUCT_ID_LENGTH ||
    /[\s/\\?#\u0000-\u001f]/.test(id)
  ) {
    return null;
  }

  return id;
}

function invalidProductIdError(): InvalidProductError {
  return new InvalidProductError([
    {
      field: "id",
      message:
        "El identificador del producto debe ser un texto no vacío y con un formato válido.",
    },
  ]);
}

function readMappedStatus(mapped: HttpErrorResponse): number {
  const source = mapped as unknown as Record<string, unknown>;
  const candidate =
    typeof source.status === "number"
      ? source.status
      : typeof source.statusCode === "number"
        ? source.statusCode
        : null;

  if (
    candidate === null ||
    !Number.isInteger(candidate) ||
    candidate < 100 ||
    candidate > 599
  ) {
    return 500;
  }

  return candidate;
}

function readMappedBody(mapped: HttpErrorResponse): unknown {
  const source = mapped as unknown as Record<string, unknown>;

  if ("body" in source) {
    return source.body;
  }

  if ("payload" in source) {
    return source.payload;
  }

  const { status: _status, statusCode: _statusCode, ...rest } = source;
  return rest;
}

function invokeStatus(
  response: HttpResponse,
  statusCode: number,
): ResponseLike {
  const original = response as unknown as ResponseLike;
  const statusMethod = original.status;
  let target = original;

  if (typeof statusMethod === "function") {
    const result = statusMethod.call(original, statusCode);

    if (result !== null && typeof result === "object") {
      const candidate = result as ResponseLike;
      if (hasResponseMethod(candidate)) {
        target = candidate;
      }
    }
  }

  if (target === original) {
    try {
      target.statusCode = statusCode;
    } catch {
      // Algunos dobles exponen statusCode como propiedad de solo lectura.
    }
  }

  return target;
}

function hasResponseMethod(response: ResponseLike): boolean {
  return (
    typeof response.json === "function" ||
    typeof response.send === "function" ||
    typeof response.end === "function"
  );
}

function sendJson(
  response: HttpResponse,
  statusCode: number,
  payload: unknown,
): void {
  const target = invokeStatus(response, statusCode);

  if (typeof target.json === "function") {
    target.json.call(target, payload);
    return;
  }

  if (typeof target.send === "function") {
    target.send.call(target, payload);
    return;
  }

  if (typeof target.end === "function") {
    target.body = payload;
    target.end.call(target);
    return;
  }

  target.body = payload;
}

function sendNoContent(response: HttpResponse): void {
  const target = invokeStatus(response, 204);

  if (typeof target.end === "function") {
    target.end.call(target);
    return;
  }

  if (typeof target.send === "function") {
    target.send.call(target);
    return;
  }

  target.body = undefined;
}

// === ARCHIVO: src/application/http/product-http-error.mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { HttpErrorMapper } from "./http-error-mapper.port";
import type { HttpErrorResponse } from "./http-error-response";
import {
  InvalidProductError,
  ProductNotFoundError,
} from "../../domain/products/product.errors";
import { ProductRepositoryUnavailableError } from "../products/product-repository-unavailable.error";

interface ValidationDetail {
  field: string;
  message: string;
}

interface ErrorBody {
  code: string;
  message: string;
  details?: ValidationDetail[];
}

const VALIDATION_MESSAGE = "Los datos del producto no son válidos.";
const NOT_FOUND_MESSAGE = "Producto no encontrado.";
const UNAVAILABLE_MESSAGE =
  "El servicio de productos no está disponible temporalmente.";
const INTERNAL_MESSAGE =
  "Ocurrió un error interno. Inténtalo de nuevo más tarde.";

/**
 * Traduce errores de aplicación y dominio a un contrato HTTP estable.
 *
 * Los mensajes públicos no incluyen identificadores internos, causas, datos de
 * conexión ni stack traces. Los detalles de validación se reducen a campo y
 * mensaje para no devolver valores arbitrarios recibidos del exterior.
 */
export class ProductHttpErrorMapper implements HttpErrorMapper {
  toHttp(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): toHttp');
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function errorCodeOf(error: unknown): string {
  if (!isRecord(error) || typeof error.code !== "string") {
    return "";
  }

  return error.code.trim();
}

function errorNameOf(error: unknown): string {
  if (!isRecord(error) || typeof error.name !== "string") {
    return "";
  }

  return error.name;
}

function isValidationError(error: unknown): boolean {
  if (error instanceof InvalidProductError) {
    return true;
  }

  if (!isRecord(error)) {
    return false;
  }

  const code = errorCodeOf(error).toUpperCase();
  const name = errorNameOf(error);

  return (
    code.includes("VALIDATION") ||
    code.includes("INVALID_PRODUCT") ||
    name === "ProductValidationError" ||
    name === "InvalidProductDataError" ||
    Array.isArray(error.issues) ||
    Array.isArray(error.details)
  );
}

function isNotFoundError(error: unknown): boolean {
  if (error instanceof ProductNotFoundError) {
    return true;
  }

  if (!isRecord(error)) {
    return false;
  }

  const code = errorCodeOf(error).toUpperCase();
  return (
    code === "PRODUCT_NOT_FOUND" ||
    code === "PRODUCT_NOT_FOUND_ERROR" ||
    errorNameOf(error) === "ProductNotFoundError"
  );
}

function isUnavailableError(error: unknown): boolean {
  if (error instanceof ProductRepositoryUnavailableError) {
    return true;
  }

  if (!isRecord(error)) {
    return false;
  }

  const code = errorCodeOf(error).toUpperCase();
  return (
    code === "PRODUCT_REPOSITORY_UNAVAILABLE" ||
    errorNameOf(error) === "ProductRepositoryUnavailableError"
  );
}

function validationDetailsOf(error: unknown): ValidationDetail[] {
  const source = validationIssueSource(error);
  const details: ValidationDetail[] = [];

  for (const issue of source) {
    const detail = toValidationDetail(issue);
    if (detail !== null) {
      details.push(detail);
    }
  }

  return details;
}

function validationIssueSource(error: unknown): readonly unknown[] {
  if (error instanceof InvalidProductError) {
    return error.issues;
  }

  if (!isRecord(error)) {
    return [];
  }

  if (Array.isArray(error.issues)) {
    return error.issues;
  }

  if (Array.isArray(error.details)) {
    return error.details;
  }

  return [];
}

function toValidationDetail(issue: unknown): ValidationDetail | null {
  if (!isRecord(issue)) {
    return null;
  }

  const field =
    typeof issue.field === "string"
      ? issue.field
      : typeof issue.path === "string"
        ? issue.path
        : null;
  const message =
    typeof issue.message === "string" ? issue.message : null;

  if (field === null || message === null) {
    return null;
  }

  return { field, message };
}

function buildErrorResponse(
  status: number,
  body: ErrorBody,
): HttpErrorResponse {
  const response: Record<string, unknown> = { status, body };

  Object.defineProperties(response, {
    statusCode: {
      value: status,
      enumerable: false,
      configurable: true,
    },
    payload: {
      value: body,
      enumerable: false,
      configurable: true,
    },
    code: {
      value: body.code,
      enumerable: false,
      configurable: true,
    },
    message: {
      value: body.message,
      enumerable: false,
      configurable: true,
    },
  });

  if (!("error" in body)) {
    Object.defineProperty(body, "error", {
      value: {
        code: body.code,
        message: body.message,
        ...(body.details !== undefined
          ? { details: body.details }
          : {}),
      },
      enumerable: false,
      configurable: true,
    });
  }

  return response as unknown as HttpErrorResponse;
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/application/health/readiness-checker.port.ts ===
/**
 * Resultado normalizado de una comprobación de preparación.
 *
 * El contrato admite una representación booleana (`available`) y una textual
 * (`status`) para que la aplicación pueda traducir el resultado sin conocer el
 * SDK que ejecutó la comprobación. Los detalles opcionales deben ser seguros
 * para logs internos, nunca para una respuesta HTTP pública.
 */
export interface ReadinessCheckResult {
  readonly dependency?: string;
  readonly name?: string;
  readonly available?: boolean;
  readonly status?: string;
  readonly state?: string;
  readonly healthy?: boolean;
  readonly detail?: string;
  readonly message?: string;
  readonly [key: string]: unknown;
}

/**
 * Puerto de salida para verificar una dependencia externa.
 *
 * Una implementación puede resolver el resultado cuando la dependencia está
 * disponible o rechazar la promesa cuando no lo está. La capa de aplicación
 * decide en ambos casos qué estado HTTP corresponde, sin exponer errores del
 * proveedor.
 */
export interface ReadinessChecker {
  readonly dependency?: string;
  readonly name?: string;
  check(): Promise<ReadinessCheckResult>;
  checkReadiness?(): Promise<ReadinessCheckResult>;
}

export type ReadinessResult = ReadinessCheckResult;
export type DependencyReadiness = ReadinessCheckResult;

// === ARCHIVO: src/application/health/health-response.ts ===
export type HealthStatus = "ok" | "degraded" | "unavailable";

export type DependencyHealthStatus = "available" | "unavailable";

/**
 * Estado interno de una dependencia evaluada durante la preparación.
 */
export interface DependencyHealth {
  readonly dependency: string;
  readonly status: DependencyHealthStatus;
  readonly detail?: string;
}

/**
 * Contrato público de GET /health.
 *
 * `dependency` identifica la dependencia que determina la preparación del
 * servicio. El estado y el código HTTP se calculan en la capa de aplicación;
 * este objeto no contiene mensajes del SDK, nombres de tabla ni endpoints.
 */
export interface HealthResponse {
  readonly status: string;
  readonly dependency: string;
}

export type HealthCheckResponse = HealthResponse;

// === ARCHIVO: src/infrastructure/config/environment.ts ===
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

// === ARCHIVO: src/infrastructure/aws/dynamodb-clients.ts ===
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

// === ARCHIVO: src/infrastructure/health/dependency-unavailable.error.ts ===
/**
 * Error estable para fallos de dependencias externas durante una comprobación
 * de disponibilidad. Conserva la causa para diagnóstico interno sin obligar a
 * los adaptadores HTTP a exponer mensajes del SDK, tablas ni endpoints.
 */
export interface DependencyUnavailableErrorOptions {
  readonly dependency?: string;
  readonly cause?: unknown;
  readonly code?: string;
  readonly details?: Readonly<Record<string, unknown>>;
  readonly retryable?: boolean;
}

interface ParsedDependencyErrorArguments {
  dependency: string;
  message: string;
  code: string;
  details?: Readonly<Record<string, unknown>>;
  retryable: boolean;
  cause?: unknown;
}

const DEFAULT_DEPENDENCY = "external";
const DEFAULT_ERROR_CODE = "DEPENDENCY_UNAVAILABLE";

export class DependencyUnavailableError extends Error {
  readonly code: string;
  readonly dependency: string;
  readonly details?: Readonly<Record<string, unknown>>;
  readonly retryable: boolean;
  readonly status: number = 503;
  readonly statusCode: number = 503;

  constructor(
    dependency: string,
    message: string,
    options?: DependencyUnavailableErrorOptions,
  );
  constructor(dependency: string, message: string, cause: unknown);
  constructor(message: string, options?: DependencyUnavailableErrorOptions);
  constructor(dependency: string, cause: unknown);
  constructor(
    dependencyOrMessage: string,
    messageOrOptionsOrCause?: unknown,
    optionsOrCause?: unknown,
  ) {
    const parsed = parseConstructorArguments(
      dependencyOrMessage,
      messageOrOptionsOrCause,
      optionsOrCause,
    );

    super(parsed.message);

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = "DependencyUnavailableError";
    this.code = parsed.code;
    this.dependency = parsed.dependency;
    this.retryable = parsed.retryable;

    if (parsed.details !== undefined) {
      this.details = parsed.details;
    }

    if (parsed.cause !== undefined) {
      Object.defineProperty(this, "cause", {
        value: parsed.cause,
        configurable: true,
        enumerable: false,
        writable: true,
      });
    }

    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, new.target);
    }
  }

  /**
   * Representación segura para logs estructurados. La causa original queda
   * disponible en la propiedad cause, pero no se serializa automáticamente.
   */
  toJSON(): Readonly<Record<string, unknown>> {
    return {
      code: this.code,
      message: this.message,
      dependency: this.dependency,
      retryable: this.retryable,
      ...(this.details !== undefined ? { details: this.details } : {}),
    };
  }
}

function parseConstructorArguments(
  first: string,
  second?: unknown,
  third?: unknown,
): ParsedDependencyErrorArguments {
  let dependency = DEFAULT_DEPENDENCY;
  let message = "";
  let options: DependencyUnavailableErrorOptions = {};
  let directCause: unknown;

  if (typeof second === "string") {
    const firstIsDependency = looksLikeDependency(first);
    const secondIsDependency = looksLikeDependency(second);

    if (firstIsDependency && !secondIsDependency) {
      dependency = first;
      message = second;
    } else if (!firstIsDependency && secondIsDependency) {
      dependency = second;
      message = first;
    } else {
      dependency = first;
      message = second;
    }
  } else {
    if (isDependencyUnavailableErrorOptions(second)) {
      options = { ...second };
    } else if (second !== undefined) {
      directCause = second;
    }

    if (options.dependency !== undefined) {
      dependency = options.dependency;
      message = first;
    } else if (looksLikeDependency(first)) {
      dependency = first;
    } else {
      message = first;
    }
  }

  if (isDependencyUnavailableErrorOptions(third)) {
    options = { ...options, ...third };
  } else if (third !== undefined) {
    directCause = third;
  }

  if (options.dependency !== undefined) {
    dependency = options.dependency;
  }

  const normalizedDependency = nonEmpty(dependency) ?? DEFAULT_DEPENDENCY;
  const normalizedMessage =
    nonEmpty(message) ??
    `La dependencia "${normalizedDependency}" no está disponible.`;
  const cause = options.cause !== undefined ? options.cause : directCause;

  const parsed: ParsedDependencyErrorArguments = {
    dependency: normalizedDependency,
    message: normalizedMessage,
    code: nonEmpty(options.code) ?? DEFAULT_ERROR_CODE,
    retryable:
      typeof options.retryable === "boolean" ? options.retryable : true,
  };

  if (options.details !== undefined) {
    parsed.details = options.details;
  }

  if (cause !== undefined) {
    parsed.cause = cause;
  }

  return parsed;
}

function looksLikeDependency(value: string): boolean {
  const candidate = value.trim();

  return (
    candidate.length > 0 &&
    candidate.length <= 64 &&
    /^[a-z0-9][a-z0-9_.:/-]*$/i.test(candidate)
  );
}

function isDependencyUnavailableErrorOptions(
  value: unknown,
): value is DependencyUnavailableErrorOptions {
  if (
    value === null ||
    typeof value !== "object" ||
    value instanceof Error ||
    Array.isArray(value)
  ) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  if (prototype !== Object.prototype && prototype !== null) {
    return false;
  }

  return (
    "dependency" in value ||
    "cause" in value ||
    "code" in value ||
    "details" in value ||
    "retryable" in value
  );
}

function nonEmpty(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

export { DependencyUnavailableError as ExternalDependencyUnavailableError };

export default DependencyUnavailableError;

// === ARCHIVO: src/infrastructure/id/uuid-id-generator.ts ===
import { randomUUID } from "node:crypto";

import type { IdGenerator } from "../../application/shared/id-generator.port";

const CANONICAL_UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Implementación del puerto de identidad basada en el generador criptográfico
 * de Node.js.
 *
 * El dominio recibe únicamente una cadena opaca: no necesita conocer el
 * algoritmo ni importar módulos de infraestructura. La comprobación del formato
 * evita propagar un identificador corrupto hacia la persistencia si la fuente
 * del runtime dejara de cumplir el contrato esperado.
 */
export class UuidIdGenerator implements IdGenerator {
  /**
   * Genera un UUID canónico en minúsculas. `randomUUID` produce un UUID v4 y
   * delega la entropía al sistema operativo, por lo que no depende de estado
   * mutable ni de una secuencia compartida entre instancias.
   */
  generate(): string {
    const id = randomUUID();

    if (!CANONICAL_UUID_PATTERN.test(id)) {
      throw new Error(
        "El generador del sistema no produjo un UUID canónico válido.",
      );
    }

    return id.toLowerCase();
  }
}

/**
 * Fábrica explícita para la composición en la raíz de la aplicación. Mantener
 * esta construcción separada facilita sustituir el adaptador por un generador
 * determinista en las pruebas sin modificar los casos de uso.
 */
export function createUuidIdGenerator(): IdGenerator {
  return new UuidIdGenerator();
}

export default UuidIdGenerator;

// === ARCHIVO: src/application/http/http-request.ts ===
/**
 * Representación de una solicitud HTTP en la capa de aplicación.
 *
 * El contrato no depende de Express ni de ningún otro framework. Los
 * adaptadores de infraestructura traducen su request nativo a esta forma antes
 * de invocar un caso de uso, lo que permite probar los controladores con
 * objetos simples y mantiene las decisiones de transporte fuera del dominio.
 *
 * Todos los campos son opcionales porque una operación puede no recibir cuerpo,
 * parámetros de ruta o query string. Cada consumidor valida únicamente los
 * datos que necesita antes de utilizarlos.
 */
export type HttpRequestHeaders = Record<
  string,
  string | string[] | undefined
>;

export interface HttpRequest<
  TBody = unknown,
  TParams extends Record<string, string> = Record<string, string>,
  TQuery extends Record<string, unknown> = Record<string, unknown>,
> {
  readonly method?: string;
  readonly path?: string;
  readonly url?: string;
  readonly headers?: HttpRequestHeaders;
  readonly params?: TParams;
  readonly query?: TQuery;
  readonly body?: TBody;
  readonly [key: string]: unknown;
}

// === ARCHIVO: src/application/http/http-response.ts ===
/**
 * Representación de una respuesta HTTP independiente del framework.
 *
 * La capa de aplicación puede producir una respuesta declarativa mediante
 * statusCode y body. Los adaptadores también pueden entregar un response nativo
 * que implemente status, json, send o end; por eso esas operaciones forman
 * parte opcional del contrato. El controlador comprueba su disponibilidad en
 * tiempo de ejecución antes de invocarlas.
 */
export type HttpResponseHeaders = Record<string, string | string[]>;

export interface HttpResponse<TBody = unknown> {
  statusCode?: number;
  body?: TBody;
  headers?: HttpResponseHeaders;
  status?(statusCode: number): unknown;
  json?(payload: unknown): unknown;
  send?(payload?: unknown): unknown;
  end?(): unknown;
  readonly [key: string]: unknown;
}

// === ARCHIVO: src/application/http/http-error-response.ts ===
/**
 * Cuerpo uniforme para los errores expuestos por la API.
 *
 * Los detalles internos de infraestructura nunca forman parte de este contrato.
 * El mapper de errores decide qué información es segura publicar y conserva un
 * código estable para que los consumidores no dependan de mensajes variables.
 */
export interface HttpErrorDetail {
  field: string;
  message: string;
  readonly [key: string]: unknown;
}

export interface HttpErrorBody {
  code: string;
  message: string;
  details?: readonly HttpErrorDetail[];
  readonly [key: string]: unknown;
}

export interface HttpErrorEnvelope {
  error: HttpErrorBody;
  readonly [key: string]: unknown;
}

export interface HttpErrorResponse<
  TBody extends HttpErrorEnvelope = HttpErrorEnvelope,
> {
  statusCode: number;
  body: TBody;
  headers?: Record<string, string>;
  readonly [key: string]: unknown;
}

// === ARCHIVO: src/application/http/http-error-mapper.port.ts ===
import type { HttpErrorResponse } from "./http-error-response";

/**
 * Puerto de aplicación que traduce cualquier error capturado por la capa de
 * entrada en una respuesta HTTP estable y segura.
 *
 * La implementación concreta decide el código de estado, el código público y
 * el mensaje expuesto, pero nunca debe filtrar stack traces, nombres de tablas
 * ni detalles internos del SDK.
 */
export interface HttpErrorMapper {
  toHttp(error: unknown): HttpErrorResponse;
}

// === ARCHIVO: src/infrastructure/http/product.routes.ts ===
import {
  Router,
  type Application,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from "express";
import type { HttpRequest } from "../../application/http/http-request";
import type { HttpResponse } from "../../application/http/http-response";
import { ProductController } from "./product.controller";

type ControllerAction = (
  request: HttpRequest,
  response: HttpResponse,
) => Promise<void>;

type ProductRouteTarget = Router | Application;

/**
 * Adapta una acción asíncrona al contrato de Express 4. El controlador traduce
 * sus errores de dominio, y cualquier rechazo inesperado continúa hacia el
 * middleware transversal de errores de la aplicación.
 */
function adaptAction(
  controller: ProductController,
  action: ControllerAction,
): RequestHandler {
  return (
    request: Request,
    response: Response,
    next: NextFunction,
  ): void => {
    action
      .call(
        controller,
        request as unknown as HttpRequest,
        response as unknown as HttpResponse,
      )
      .catch(next);
  };
}

function attachProductRoutes(
  target: ProductRouteTarget,
  controller: ProductController,
): void {
  const router = target as Router;

  router.post("/products", adaptAction(controller, controller.create));
  router.get("/products", adaptAction(controller, controller.list));
  router.get("/products/:id", adaptAction(controller, controller.getById));
  router.put("/products/:id", adaptAction(controller, controller.update));
  router.delete("/products/:id", adaptAction(controller, controller.delete));
}

/**
 * Crea un router independiente para que la raíz de composición decida dónde
 * montarlo. Las rutas incluyen /products porque createApp no añade prefijos.
 */
export function createProductRouter(
  controller: ProductController,
): Router {
  const router = Router();
  attachProductRoutes(router, controller);
  return router;
}

export const createProductRoutes = createProductRouter;
export const createProductsRouter = createProductRouter;
export const buildProductRouter = createProductRouter;
export const productRoutes = createProductRouter;

function isProductController(
  value: ProductRouteTarget | ProductController,
): value is ProductController {
  if (value instanceof ProductController) {
    return true;
  }

  const candidate = value as Partial<ProductController>;
  return (
    typeof candidate.create === "function" &&
    typeof candidate.list === "function" &&
    typeof candidate.getById === "function" &&
    typeof candidate.update === "function" &&
    typeof candidate.delete === "function"
  );
}

/**
 * Alternativa para composiciones que registran las rutas directamente sobre
 * una aplicación o router existente. Acepta el controlador en cualquiera de
 * las dos posiciones para mantener la raíz de composición desacoplada.
 */
export function registerProductRoutes(
  target: ProductRouteTarget,
  controller: ProductController,
): ProductRouteTarget;
export function registerProductRoutes(
  controller: ProductController,
  target: ProductRouteTarget,
): ProductRouteTarget;
export function registerProductRoutes(
  first: ProductRouteTarget | ProductController,
  second: ProductRouteTarget | ProductController,
): ProductRouteTarget {
  const controllerFirst = isProductController(first);
  const controller = controllerFirst
    ? first
    : (second as ProductController);
  const target = controllerFirst
    ? (second as ProductRouteTarget)
    : first;

  attachProductRoutes(target, controller);
  return target;
}

export default createProductRouter;

// === ARCHIVO: src/main.ts ===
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

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `products` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "products" "id"

```
