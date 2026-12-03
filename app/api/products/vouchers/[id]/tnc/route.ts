import { voucherTncListSchema } from "@/features/promotion";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const promo = await prisma.promotion.findUnique({
      where: { id },
      select: {
        termsAndConditions: true,
      },
    });

    if (!promo) {
      return NextResponse.json(
        {
          success: false,
          code: "NOT_FOUND",
          message: "Promotion not found",
        },
        { status: 404 }
      );
    }

    const tncResult = voucherTncListSchema.parse(promo.termsAndConditions);

    return NextResponse.json(
      {
        success: true,
        code: "SUCCESS",
        message: "Voucher terms and coditions fetch successfully.",
        body: tncResult,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong",
        ...(process.env.NODE_ENV === "development" && {
          error: err instanceof Error ? err.message : String(err),
        }),
      },
      { status: 500 }
    );
  }
}
