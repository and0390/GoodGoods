export type DomainErrorCategory = "INPUT" | "BUSINESS" | "INVARIANT";

/**
 * Abstract base class for all domain engine errors (pricing, shipping, etc.).
 * Categorizes failures by how application boundaries (API routes, server actions)
 * should respond, while allowing each bounded context to narrow its own `code` union.
 */
export abstract class DomainError<
  TCode extends string = string,
> extends Error {
  abstract readonly category: DomainErrorCategory;

  constructor(
    public readonly code: TCode,
    message: string,
    public readonly details?: Record<string, unknown>
  ) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Caller contract violation (malformed input, negative amounts/weights, duplicate IDs).
 */
export class DomainInputError<
  TCode extends string = string,
> extends DomainError<TCode> {
  readonly category = "INPUT" as const;
}

/**
 * Recoverable runtime business state conflict (e.g., stale voucher override, unavailable warehouse).
 * Typically maps to HTTP 409 Conflict at transport boundaries.
 */
export class DomainBusinessError<
  TCode extends string = string,
> extends DomainError<TCode> {
  readonly category = "BUSINESS" as const;
}

/**
 * Internal mathematical or domain invariant breach (e.g., allocation exceeding total weight).
 * Typically maps to HTTP 500 Internal Server Error at transport boundaries.
 */
export class DomainInvariantError<
  TCode extends string = string,
> extends DomainError<TCode> {
  readonly category = "INVARIANT" as const;
}
