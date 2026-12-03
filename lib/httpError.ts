import { ErrorCode } from "./errorCode";

export class HttpError extends Error {
  public statusCode: number;
  public code: ErrorCode;
  constructor(statusCode: number, code: ErrorCode, message?: string) {
    super(message);

    this.statusCode = statusCode;
    this.code = code;

    Object.setPrototypeOf(this, HttpError.prototype);
  }
}
