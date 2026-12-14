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