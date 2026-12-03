import { getSession } from "@/app/(shared)/_lib/getSession";
import { getCart } from "@/features/cart/server";
import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          code: "UNAUTHORIZED",
          message: "Authentication is required to access this resource.",
          body: null,
        },
        { status: 401 }
      );
    }

    const cart = await getCart(session.user.id);

    if (!cart) {
      logger.warn(
        { route: "GET /api/cart", userId: session.user.id },
        "ORPHAN_USER_MISSING_CART"
      );

      return NextResponse.json(
        {
          success: true,
          code: "SUCCESS",
          message: "Cart fetched successfully.",
          body: null,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        code: "SUCCESS",
        message: "Cart fetched successfully.",
        body: cart,
      },
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error("Unexpected error:", err);

    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong.",
        body: null,
      },
      {
        status: 500,
      }
    );
  }
}
