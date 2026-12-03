import "server-only";
import pino, { type Logger as PinoLogger } from "pino";

export type AppLogger = {
  debug(obj: Record<string, unknown>, msg?: string): void;
  debug(msg: string): void;
  info(obj: Record<string, unknown>, msg?: string): void;
  info(msg: string): void;
  warn(obj: Record<string, unknown>, msg?: string): void;
  warn(msg: string): void;
  error(obj: Record<string, unknown>, msg?: string): void;
  error(msg: string): void;
  child(bindings: Record<string, unknown>): AppLogger;
};

const isProduction = process.env.NODE_ENV === "production";

const globalForLogger = globalThis as unknown as {
  rootLogger?: PinoLogger;
};

function createRootLogger(): PinoLogger {
  return pino({
    level: process.env.LOG_LEVEL ?? (isProduction ? "info" : "debug"),
    base: {
      service: "goodgoods-api",
      env: process.env.NODE_ENV ?? "development",
    },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: {
      paths: [
        "req.headers.authorization",
        "req.headers.cookie",
        "*.password",
        "*.token",
        "*.secret",
      ],
      censor: "[REDACTED]",
    },
    serializers: {
      err: (err: unknown) => {
        const serialized = pino.stdSerializers.err(err as Error);
        // Pertahankan metadata DomainError (DomainBusinessError, DomainInputError, dll.)
        if (err && typeof err === "object") {
          const domainErr = err as { code?: unknown; details?: unknown };
          if (typeof domainErr.code === "string") {
            serialized.code = domainErr.code;
          }
          if (domainErr.details !== undefined) {
            serialized.details = domainErr.details;
          }
        }
        return serialized;
      },
    },
    ...(isProduction
      ? {}
      : {
          transport: {
            target: "pino-pretty",
            options: {
              colorize: true,
              translateTime: "HH:MM:ss.l",
              ignore: "pid,hostname,service,env",
            },
          },
        }),
  });
}

export const logger: AppLogger =
  globalForLogger.rootLogger ?? createRootLogger();

if (!isProduction) {
  globalForLogger.rootLogger = logger as PinoLogger;
}
