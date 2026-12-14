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