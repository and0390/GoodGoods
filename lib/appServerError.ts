import { ErrorCode } from "./errorCode";

export class AppServerError extends Error {
  constructor(
    public code: ErrorCode,
    message: string
  ) {
    super(message);
    this.name = "AppServerError";
    Object.setPrototypeOf(this, AppServerError.prototype);
  }
}
