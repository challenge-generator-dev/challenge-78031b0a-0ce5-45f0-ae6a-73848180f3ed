# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de productos en DynamoDB con Express**.

| | |
|---|---|
| Tema | CRUD de productos con Express y DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal por capas con puertos y adaptadores: dominio y casos de uso independientes, adaptadores HTTP y DynamoDB, y composición exclusivamente en el punto de entrada. |
| Tiempo estimado | 10 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @types/supertest 7.2.1
- dotenv 18.0.10
- express 4.22.3
- supertest 7.3.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `npm install --no-audit --no-fund && npm run build && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de la estructura básica**: Proyecto configurado con Express y DynamoDB, y estructura básica creada.
- **Fase 2 — Implementación de la lógica de negocio para las operaciones CRUD**: Lógica de negocio implementada para las operaciones CRUD, con manejo de errores y validaciones.
- **Fase 3 — Cobertura de pruebas unitarias con Jest**: Pruebas unitarias implementadas para las operaciones CRUD, cubriendo casos felices y casos borde.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/http/app-factory.ts` — La pieza p1 (configuración de Express y middleware transversal, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/health/dynamodb-health.checker.ts` — La pieza p2 (verificación aislada de una dependencia DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/products/product.service.ts` — La pieza p3 (reglas de negocio y validación de un CRUD, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts` — La pieza p4 (persistencia CRUD y mapeo de DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/product.controller.ts` — La pieza p5 (adaptación REST de casos de uso, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/http/product-http-error.mapper.ts` — La pieza p6 (mapeo seguro de errores y diseño de unidades comprobables con Jest, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (2)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/acceptance/f2.test.ts` — `ProductRepository.save`
      Se invoca `save` sobre `ProductRepository`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/acceptance/f2.test.ts` — `ProductRepository.list`
      Se invoca `list` sobre `ProductRepository`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (32)

- `package.json`
- `tsconfig.json`
- `src/domain/products/product.ts`
- `src/domain/products/product.errors.ts`
- `src/domain/products/product-repository.port.ts`
- `src/application/products/product-use-cases.port.ts`
- `src/application/shared/id-generator.port.ts`
- `src/application/products/product-repository-unavailable.error.ts`
- `src/infrastructure/http/app-factory.ts`
- `src/infrastructure/health/dynamodb-health.checker.ts`
- `src/application/products/product.service.ts`
- `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts`
- `src/infrastructure/http/product.controller.ts`
- `src/application/http/product-http-error.mapper.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/application/health/readiness-checker.port.ts`
- `src/application/health/health-response.ts`
- `src/infrastructure/config/environment.ts`
- `src/infrastructure/aws/dynamodb-clients.ts`
- `src/infrastructure/health/dependency-unavailable.error.ts`
- `src/infrastructure/id/uuid-id-generator.ts`
- `src/application/http/http-request.ts`
- `src/application/http/http-response.ts`
- `src/application/http/http-error-response.ts`
- `src/application/http/http-error-mapper.port.ts`
- `src/infrastructure/http/product.routes.ts`
- `src/main.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain/products` (presente)
- `src/application/products` (presente)
- `src/application/shared` (presente)
- `src/application/health` (presente)
- `src/application/http` (presente)
- `src/infrastructure/aws` (presente)
- `src/infrastructure/config` (presente)
- `src/infrastructure/health` (presente)
- `src/infrastructure/id` (presente)
- `src/infrastructure/persistence/dynamodb` (presente)
- `src/infrastructure/http` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal por capas con puertos y adaptadores: dominio y casos de uso independientes, adaptadores HTTP y DynamoDB, y composición exclusivamente en el punto de entrada.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c1-1)
- Mision: Persistir y consultar productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
