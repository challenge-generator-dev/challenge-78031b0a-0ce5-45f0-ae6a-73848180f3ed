# Implementación de CRUD de productos en DynamoDB con Express

El sistema debe permitir la gestión de productos en una tienda en línea. Los productos tienen un identificador único, nombre, descripción, precio y stock. La API REST debe soportar operaciones CRUD sobre estos productos, utilizando DynamoDB como base de datos y Express como framework para el servidor. Las operaciones deben estar cubiertas por pruebas unitarias con Jest.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de la estructura básica

**Objetivo:** Establecer el entorno de desarrollo y crear la estructura básica del proyecto con Express y DynamoDB.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el proyecto con Express y DynamoDB.
- Crea la estructura básica del proyecto incluyendo las rutas necesarias para las operaciones CRUD.

**Entregable:** Proyecto configurado con Express y DynamoDB, y estructura básica creada.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que DynamoDB es una base de datos NoSQL.
- Utiliza el marco de trabajo del lenguaje principal para configurar el servidor.

</details>

### Fase 2: Implementación de la lógica de negocio para las operaciones CRUD

**Objetivo:** Implementar la lógica de negocio para las operaciones de creación, lectura, actualización y eliminación de productos.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la lógica para crear, leer, actualizar y eliminar productos en DynamoDB.
- Asegúrate de manejar correctamente los errores y validaciones, como precios negativos y nombres duplicados.

**Entregable:** Lógica de negocio implementada para las operaciones CRUD, con manejo de errores y validaciones.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que DynamoDB utiliza claves primarias para identificar los productos.
- Utiliza el mapeador relacional proporcionado por el marco de trabajo del lenguaje principal para interactuar con DynamoDB.

</details>

### Fase 3: Cobertura de pruebas unitarias con Jest

**Objetivo:** Cubrir las operaciones CRUD con pruebas unitarias utilizando Jest.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Escribe pruebas unitarias para cada operación CRUD utilizando Jest.
- Asegúrate de que las pruebas cubran los casos felices y los casos borde del dominio.

**Entregable:** Pruebas unitarias implementadas para las operaciones CRUD, cubriendo casos felices y casos borde.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Jest para escribir y ejecutar tus pruebas unitarias.
- Asegúrate de que tus pruebas sean independientes y no compartan estado.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es DynamoDB y cómo se utiliza en este proyecto?
- **paraQueSirve**: ¿Para qué sirve Express en este proyecto y cómo se integra con DynamoDB?
- **comoSeUsa**: ¿Cómo se implementan las operaciones CRUD en este proyecto?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar las operaciones CRUD y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de las operaciones CRUD en este proyecto?

## Criterios de Evaluacion

- Configuración inicial y creación de la estructura básica del proyecto.
- Implementación de la lógica de negocio para las operaciones CRUD.
- Cobertura de pruebas unitarias con Jest para las operaciones CRUD.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de la estructura básica | configuración de Express y middleware transversal | `src/infrastructure/http/app-factory.ts:createApp` | La aplicación Express arranca con parser JSON, ruta de salud y respuestas transversales para rutas inexistentes y errores no controlados.; El chequeo de DynamoDB distingue una tabla activa de una dependencia no disponible sin exponer detalles del SDK.; Las pruebas de la fase aíslan tanto el puerto de disponibilidad como el cliente de DynamoDB. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de la estructura básica | verificación aislada de una dependencia DynamoDB | `src/infrastructure/health/dynamodb-health.checker.ts:DynamoDbHealthChecker` | La aplicación Express arranca con parser JSON, ruta de salud y respuestas transversales para rutas inexistentes y errores no controlados.; El chequeo de DynamoDB distingue una tabla activa de una dependencia no disponible sin exponer detalles del SDK.; Las pruebas de la fase aíslan tanto el puerto de disponibilidad como el cliente de DynamoDB. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de la lógica de negocio para las operaciones CRUD | reglas de negocio y validación de un CRUD | `src/application/products/product.service.ts:ProductService` | Las operaciones CRUD aplican sus reglas de negocio a través de ProductService y de un puerto de persistencia.; DynamoProductRepository persiste, consulta, actualiza y elimina productos sin filtrar tipos ni errores concretos del SDK.; ProductController expone las operaciones REST, asigna los códigos de éxito y delega los errores a un colaborador inyectado.; Las validaciones, los productos inexistentes y los fallos de persistencia tienen comportamientos observables diferenciados. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de la lógica de negocio para las operaciones CRUD | persistencia CRUD y mapeo de DynamoDB | `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts:DynamoProductRepository` | Las operaciones CRUD aplican sus reglas de negocio a través de ProductService y de un puerto de persistencia.; DynamoProductRepository persiste, consulta, actualiza y elimina productos sin filtrar tipos ni errores concretos del SDK.; ProductController expone las operaciones REST, asigna los códigos de éxito y delega los errores a un colaborador inyectado.; Las validaciones, los productos inexistentes y los fallos de persistencia tienen comportamientos observables diferenciados. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de la lógica de negocio para las operaciones CRUD | adaptación REST de casos de uso | `src/infrastructure/http/product.controller.ts:ProductController` | Las operaciones CRUD aplican sus reglas de negocio a través de ProductService y de un puerto de persistencia.; DynamoProductRepository persiste, consulta, actualiza y elimina productos sin filtrar tipos ni errores concretos del SDK.; ProductController expone las operaciones REST, asigna los códigos de éxito y delega los errores a un colaborador inyectado.; Las validaciones, los productos inexistentes y los fallos de persistencia tienen comportamientos observables diferenciados. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Cobertura de pruebas unitarias con Jest | mapeo seguro de errores y diseño de unidades comprobables con Jest | `src/application/http/product-http-error.mapper.ts:ProductHttpErrorMapper` | La suite Jest cubre casos felices y casos borde de las piezas p1 a p6, incluidas creación, consulta, listado, actualización y eliminación.; ProductHttpErrorMapper produce respuestas 400, 404, 503 y 500 sin filtrar mensajes internos ni stack traces.; La suite se ejecuta sin credenciales, red ni llamadas reales a DynamoDB.; Los archivos de prueba se derivan de los acceptanceCases y no se declaran como piezas de producción. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
