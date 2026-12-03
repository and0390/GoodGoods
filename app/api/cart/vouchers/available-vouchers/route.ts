import { getSession } from "@/app/(shared)/_lib/getSession";
import { promotionOverridesSchema, toOverridesRecord } from "@/features/cart";
import { getAvailableCartVouchers } from "@/features/cart/server";
import {
  DomainBusinessError,
  DomainInputError,
  DomainInvariantError,
} from "@/lib/domainError";
import { logger } from "@/lib/logger";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

export async function POST(req: NextRequest) {
  const startedAt = performance.now();
  const requestId = req.headers.get("x-request-id") ?? crypto.randomUUID();
  const responseHeaders = { "x-request-id": requestId };

  let reqLogger = logger.child({
    requestId,
    route: "POST /api/cart/vouchers/available-vouchers",
  });

  try {
    const session = await getSession();

    if (!session) {
      reqLogger.warn(
        {
          statusCode: 401,
          durationMs: Math.round(performance.now() - startedAt),
        },
        "AUTH_UNAUTHORIZED"
      );
      return NextResponse.json(
        {
          success: false,
          code: "UNAUTHORIZED",
          message: "Authentication is required to access this resource.",
          error: null,
        },
        { status: 401, headers: responseHeaders }
      );
    }

    const userId = session.user.id;
    reqLogger = reqLogger.child({ userId });

    const body: unknown = await req.json().catch(() => undefined);

    const parsedBody = promotionOverridesSchema.safeParse(body);
    if (!parsedBody.success) {
      const flattenedError = z.flattenError(parsedBody.error);
      reqLogger.warn(
        {
          statusCode: 400,
          durationMs: Math.round(performance.now() - startedAt),
          issues: flattenedError,
        },
        "INVALID_VOUCHER_OVERRIDES_PAYLOAD"
      );
      return NextResponse.json(
        {
          success: false,
          code: "BAD_REQUEST",
          message: "Invalid payload format.",
          error: flattenedError,
        },
        { status: 400, headers: responseHeaders }
      );
    }

    const response = await getAvailableCartVouchers({
      userId,
      overrides: toOverridesRecord(parsedBody.data.overrides),
      logger: reqLogger,
    });

    reqLogger.info(
      {
        statusCode: 200,
        durationMs: Math.round(performance.now() - startedAt),
        sectionCount: response.sections.length,
        voucherCount: response.vouchers.length,
        totalSavings: response.summary.totalSavings,
      },
      "AVAILABLE_VOUCHERS_FETCHED"
    );

    return NextResponse.json(
      {
        success: true,
        code: "SUCCESS",
        message: "Available vouchers fetched successfully.",
        body: response,
      },
      { status: 200, headers: responseHeaders }
    );
  } catch (err) {
    const durationMs = Math.round(performance.now() - startedAt);

    if (err instanceof DomainInputError || err instanceof DomainBusinessError) {
      const statusCode = err instanceof DomainBusinessError ? 409 : 400;
      reqLogger.warn({ err, statusCode, durationMs }, err.code);
      return NextResponse.json(
        {
          success: false,
          code: err.code,
          message: err.message,
          error: err.details ?? null,
        },
        { status: statusCode, headers: responseHeaders }
      );
    }

    const isInvariantError = err instanceof DomainInvariantError;

    if (isInvariantError) {
      reqLogger.error({ err, statusCode: 500, durationMs }, err.code);
    } else {
      reqLogger.error(
        { err, statusCode: 500, durationMs },
        "UNHANDLED_AVAILABLE_VOUCHERS_ERROR"
      );
    }

    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: isInvariantError
          ? "Internal calculation invariant error"
          : "Internal server error.",
        ...(process.env.NODE_ENV === "development" && {
          error: err instanceof Error ? err.message : String(err),
        }),
      },
      { status: 500, headers: responseHeaders }
    );
  }
}
