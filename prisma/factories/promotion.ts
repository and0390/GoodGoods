import { Prisma } from "@/app/generated/prisma/client";
import {
  DiscountType,
  IssuerType,
  MinPurchaseType,
  PromoCategory,
  PromotionSource,
  RedemptionType,
} from "@/app/generated/prisma/enums";
import { faker } from "@faker-js/faker";
import { createId } from "@paralleldrive/cuid2";
import { PROMOTION_PARTNER_CODE_LIST, PROMOTION_PARTNERS } from "./partners";

const PROMO_SEED_CONFIG = {
  claimSeed: {
    promoCodeClaimRange: { min: 0, max: 20 },
    automaticUsageRange: { min: 0, max: 5 },
  },
};

const PARTNER_ID_BY_CODE = new Map(
  PROMOTION_PARTNERS.map((partner) => [partner.code, partner.id])
);

export type PromotionRestrictionType =
  | "UNRESTRICTED"
  | "MERCHANT"
  | "CATEGORY"
  | "VARIANT"
  | "COMBINED";

function formatRupiah(value: number): string {
  return `Rp${value.toLocaleString("id-ID")}`;
}

const PROMO_DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  day: "2-digit",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function formatPromotionDate(date: Date): string {
  const parts = PROMO_DATE_FORMATTER.formatToParts(date);
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return `${values.day} ${values.month} ${values.year} ${values.hour}.${values.minute} WIB`;
}

type PromotionTermsInput = {
  type: DiscountType;
  promoCategory: PromoCategory;
  value: number;
  maxDiscount: number | null;
  minPurchase: number;
  usageLimit: number | null;
  startDate: Date;
  endDate: Date;
  scopeName?: string;
  requiresPaymentMethod: string | null;
  redemptionType: RedemptionType;
  restrictionType: PromotionRestrictionType;
};

function determinePromoCategory(isVoucher: boolean): PromoCategory {
  const isFreeShipping =
    isVoucher && faker.number.int({ min: 1, max: 100 }) <= 4;
  return isFreeShipping
    ? PromoCategory.FREE_SHIPPING
    : PromoCategory.PRICE_DISCOUNT;
}

function determineRedemption(isFlashSale: boolean): RedemptionType {
  if (isFlashSale) {
    return RedemptionType.AUTO;
  }

  const isAuto = faker.number.int({ min: 1, max: 100 }) <= 70;
  return isAuto ? RedemptionType.AUTO : RedemptionType.PROMO_CODE;
}

function makePromotionCode(
  restrictionType: PromotionRestrictionType,
  index: number
) {
  let prefix = "PRD";

  if (restrictionType === "UNRESTRICTED") prefix = "PLT";
  else if (restrictionType === "CATEGORY") prefix = "CAT";
  else if (restrictionType === "MERCHANT") prefix = "MRC";

  const suffix = String(index).padStart(3, "0");
  const random = faker.string.alphanumeric({ length: 4, casing: "upper" });
  return `${prefix}-${suffix}-${random}`;
}

function determineDiscountValue(promoCategory: PromoCategory): {
  discountType: DiscountType;
  value: number;
  maxDiscount: number | null;
} {
  const isPercentage = faker.number.int({ min: 1, max: 100 }) <= 60;
  const discountType = isPercentage
    ? DiscountType.PERCENTAGE
    : DiscountType.FIXED_AMOUNT;

  if (promoCategory === PromoCategory.FREE_SHIPPING) {
    if (discountType === DiscountType.PERCENTAGE) {
      return {
        discountType,
        value: faker.helpers.arrayElement([50, 70, 100]),
        maxDiscount: faker.helpers.arrayElement([10000, 15000, 20000, 30000]),
      };
    }
    return {
      discountType,
      value: faker.helpers.arrayElement([10000, 15000, 20000, 25000]),
      maxDiscount: null,
    };
  }

  if (discountType === DiscountType.PERCENTAGE) {
    return {
      discountType,
      value: faker.number.int({ min: 5, max: 30 }),
      maxDiscount: faker.helpers.arrayElement([
        15000, 25000, 50000, 75000, 100000,
      ]),
    };
  }

  return {
    discountType,
    value: faker.helpers.arrayElement([
      5000, 10000, 15000, 20000, 25000, 50000,
    ]),
    maxDiscount: null,
  };
}

function determineMinPurchase(
  isVoucher: boolean,
  discountType: DiscountType,
  discountValue: number
): { amount: number; minPurchaseType: MinPurchaseType } {
  const isMinPurchaseQuantity = faker.number.int({ min: 1, max: 100 }) <= 60;

  if (isMinPurchaseQuantity) {
    return {
      minPurchaseType: "QUANTITY",
      amount: faker.helpers.arrayElement([1, 2]),
    };
  }

  if (!isVoucher) {
    return {
      minPurchaseType: "QUANTITY",
      amount: 0,
    };
  }

  if (discountType === DiscountType.FIXED_AMOUNT) {
    return {
      minPurchaseType: "AMOUNT",
      amount: discountValue * faker.helpers.arrayElement([2, 3, 4, 5]),
    };
  }

  return {
    minPurchaseType: "AMOUNT",
    amount: faker.helpers.arrayElement([
      30_000, 50_000, 65_000, 70_000, 75_000, 90_000, 100_000, 150_000, 300_000,
      500_000,
    ]),
  };
}

function determineIssuer(
  requiresPaymentMethod: string | null,
  restrictionType: PromotionRestrictionType,
  issuerMerchantId?: string
): {
  issuerType: IssuerType;
  issuerMerchantId: string | null;
  issuerPartnerId: string | null;
} {
  if (requiresPaymentMethod) {
    const partnerId =
      PARTNER_ID_BY_CODE.get(requiresPaymentMethod) ?? PROMOTION_PARTNERS[0].id;
    return {
      issuerType: IssuerType.PARTNER,
      issuerMerchantId: null,
      issuerPartnerId: partnerId,
    };
  }

  if (
    issuerMerchantId &&
    (restrictionType === "VARIANT" || restrictionType === "MERCHANT")
  ) {
    return {
      issuerType: IssuerType.MERCHANT,
      issuerMerchantId,
      issuerPartnerId: null,
    };
  }

  return {
    issuerType: IssuerType.PLATFORM,
    issuerMerchantId: null,
    issuerPartnerId: null,
  };
}

function determineRequiresPaymentMethod(isVoucher: boolean): string | null {
  const isPaymentBound =
    isVoucher && faker.number.int({ min: 1, max: 100 }) <= 25;
  return isPaymentBound
    ? faker.helpers.arrayElement(PROMOTION_PARTNER_CODE_LIST)
    : null;
}

function makePromotionTerms(input: PromotionTermsInput) {
  const isFreeShipping = input.promoCategory === PromoCategory.FREE_SHIPPING;
  const discountContent = isFreeShipping
    ? input.type === DiscountType.PERCENTAGE
      ? `Gratis ongkir ${input.value}%${input.maxDiscount ? ` maks. ${formatRupiah(input.maxDiscount)}` : ""}`
      : `Gratis ongkir hingga ${formatRupiah(input.value)}`
    : input.type === DiscountType.PERCENTAGE
      ? `Diskon ${input.value}%${input.maxDiscount ? ` maks. ${formatRupiah(input.maxDiscount)}` : ""}`
      : `Potongan ${formatRupiah(input.value)}`;

  const minimumContent =
    input.minPurchase > 0
      ? ` dengan transaksi min. ${formatRupiah(input.minPurchase)}.`
      : ".";

  const quotaContent = input.usageLimit
    ? `Kuota promo terbatas. Maksimum ${input.usageLimit.toLocaleString("id-ID")} kali penggunaan.`
    : "Kuota promo terbatas.";

  const productContent =
    input.restrictionType === "VARIANT"
      ? input.scopeName
        ? `Berlaku untuk produk tertentu: ${input.scopeName}.`
        : "Berlaku untuk produk tertentu."
      : input.restrictionType === "CATEGORY"
        ? `Berlaku untuk kategori ${input.scopeName ?? "tertentu"}.`
        : "Berlaku untuk semua produk di GoodGoods.";

  const paymentContent = input.requiresPaymentMethod
    ? `Berlaku untuk metode pembayaran ${input.requiresPaymentMethod}.`
    : "Semua metode pembayaran.";

  const usageContent =
    input.redemptionType === RedemptionType.PROMO_CODE
      ? "Masukkan kode promo saat checkout. Tidak dapat digabung dengan promo lain."
      : "Promo diterapkan otomatis saat checkout jika seluruh syarat terpenuhi. Tidak dapat digabung dengan promo lain.";

  return [
    {
      title: "Keuntungan dan ketentuan transaksi",
      content: `${discountContent}${minimumContent}`,
    },
    {
      title: "Periode promo",
      content: `${formatPromotionDate(input.startDate)} hingga ${formatPromotionDate(input.endDate)}.`,
    },
    {
      title: "Kuota promo",
      content: quotaContent,
    },
    {
      title: "Produk",
      content: productContent,
    },
    {
      title: "Metode pembayaran",
      content: paymentContent,
    },
    {
      title: "Penggunaan promo",
      content: usageContent,
    },
  ];
}

export function makePromotionData(params: {
  source: PromotionSource;
  restrictionType: PromotionRestrictionType;
  index: number;
  userIds: string[];
  scopeName?: string;
  scopeMerchantId?: string;
  issuerMerchantId?: string;
}) {
  const {
    source,
    restrictionType,
    index,
    userIds,
    scopeName,
    issuerMerchantId,
  } = params;

  const promotionId = createId();
  const isVoucher = source === PromotionSource.VOUCHER;
  const isFlashSale = source === PromotionSource.FLASH_SALE;

  const promoCategory = determinePromoCategory(isVoucher);
  const redemptionType = determineRedemption(isFlashSale);
  const code = makePromotionCode(restrictionType, index);

  const {
    discountType,
    value: discountValue,
    maxDiscount,
  } = determineDiscountValue(promoCategory);

  const { minPurchaseType, amount: minPurchase } = determineMinPurchase(
    isVoucher,
    discountType,
    discountValue
  );

  const requiresPaymentMethod = determineRequiresPaymentMethod(isVoucher);

  const {
    issuerType,
    issuerMerchantId: finalIssuerMerchantId,
    issuerPartnerId,
  } = determineIssuer(requiresPaymentMethod, restrictionType, issuerMerchantId);

  const startDate = faker.date.recent({ days: 10 });
  const endDate = faker.date.soon({
    days: 30,
    refDate: startDate,
  });

  const usageLimit =
    redemptionType === "PROMO_CODE"
      ? faker.helpers.arrayElement([100, 250, 500, 1000, 2000])
      : null;

  const perUserLimit =
    redemptionType === "AUTO" ? faker.helpers.arrayElement([3, 5, 10]) : 1;

  const claimCount =
    redemptionType === "PROMO_CODE"
      ? faker.number.int({
          min: PROMO_SEED_CONFIG.claimSeed.promoCodeClaimRange.min,
          max: Math.min(
            userIds.length,
            PROMO_SEED_CONFIG.claimSeed.promoCodeClaimRange.max
          ),
        })
      : faker.number.int({
          min: PROMO_SEED_CONFIG.claimSeed.automaticUsageRange.min,
          max: Math.min(
            userIds.length,
            PROMO_SEED_CONFIG.claimSeed.automaticUsageRange.max
          ),
        });

  const claimedUserIds =
    claimCount > 0 ? faker.helpers.arrayElements(userIds, claimCount) : [];

  const claimedUsers =
    claimedUserIds.length > 0
      ? claimedUserIds.map((userId) => {
          const userUsedCount =
            redemptionType === "AUTO"
              ? faker.number.int({ min: 1, max: perUserLimit })
              : faker.number.int({ min: 0, max: 1 });
          return {
            userId,
            promotionId,
            usedCount: userUsedCount,
          } satisfies Prisma.PromotionUsageCreateManyInput;
        })
      : undefined;

  const usedCount = claimedUsers
    ? claimedUsers.reduce((sum, u) => sum + (u.usedCount ?? 0), 0)
    : 0;

  const termsAndConditions = makePromotionTerms({
    type: discountType,
    promoCategory,
    value: discountValue,
    maxDiscount,
    minPurchase,
    usageLimit,
    startDate,
    endDate,
    restrictionType,
    scopeName,
    requiresPaymentMethod,
    redemptionType,
  });

  const scopeLabel =
    restrictionType === "VARIANT"
      ? "Product"
      : restrictionType === "CATEGORY"
        ? "Category"
        : "Platform";

  const sourceLabel = isFlashSale ? "Flash Sale" : "Voucher";

  return {
    promotion: {
      name: `${sourceLabel} ${scopeLabel} #${String(index).padStart(3, "0")}`,
      id: promotionId,
      code,
      value: discountValue,
      minPurchase,
      minPurchaseType,
      maxDiscount,
      usageLimit,
      usedCount,
      type: discountType,
      promoCategory,
      redemptionType,
      startDate,
      endDate,
      perUserLimit,
      isActive: true,
      requiresPaymentMethod,
      source,
      issuerType,
      issuerMerchantId: finalIssuerMerchantId,
      issuerPartnerId,
      termsAndConditions,
    } satisfies Prisma.PromotionCreateManyInput,
    claimedUsers,
  };
}
