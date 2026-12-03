import {
  Option,
  OptionValue,
  ProductDetail,
  Rating,
  ShippingVoucher,
  Specification,
  TncHighLight,
  Variant,
  Voucher,
} from "@/app/(shared)/_types/productDetail";
import { filterCategoryHierarchyIds } from "@/features/home/utils/categoryHierarchy";
import getReviewAggregate from "@/features/product-reviews/repository/getReviewAggregate";
import {
  buildPriceBreakdown,
  deriveStackGroup,
  deriveTier,
  evaluateItemEstimate,
  generateProductVoucherLabel,
  generateShippingVoucherLabel,
  generateVoucherMinPurchaseLabel,
  matchesPromotionRestrictions,
  type DiscountCategory,
  type DiscountSource,
  type IssuerType,
  type ProductPromotion,
} from "@/features/promotion";
import {
  findActiveProductPromotions,
  findProductById,
} from "@/features/promotion/server";
import { findActiveShippingPromotions } from "@/features/shipping/server";
import "server-only";
import getVoucherImageUrl from "../utils/getVoucherImageUrl";
import resolveDefaultVariant from "../utils/resolveDefaultVariant";
import getProductBreadcrumbs from "./getProductBreadCrumbs";

type RawProduct = NonNullable<Awaited<ReturnType<typeof findProductById>>>;

type RawProductOptions = RawProduct["options"];

type RawPromo = ProductPromotion;

function isBlockedByAppliedWinners(
  candidate: {
    id: string;
    stackGroupId: string | null;
    source: DiscountSource;
    promoCategory: DiscountCategory;
    requiresPaymentMethod: string | null;
    issuerType: IssuerType;
  },
  appliedWinners: {
    id: string;
    stackGroupId: string | null;
    source: DiscountSource;
    promoCategory: DiscountCategory;
    requiresPaymentMethod: string | null;
    issuerType: IssuerType;
  }[]
) {
  const candidateTier = deriveTier(candidate);
  const candidateGroup = deriveStackGroup(candidate, candidateTier);

  return appliedWinners.some((winner) => {
    if (candidate.id === winner.id) return false;
    const winnerTier = deriveTier(winner);
    const winnerGroup = deriveStackGroup(winner, winnerTier);
    return candidateGroup === winnerGroup;
  });
}

function deriveTncHighlight(
  candidate: {
    minPurchase: number;
    stackGroupId: string | null;
    id: string;
    requiresPaymentMethod: string | null;
    source: DiscountSource;
    promoCategory: DiscountCategory;
    issuerType: IssuerType;
  },
  appliedWinners: {
    id: string;
    stackGroupId: string | null;
    requiresPaymentMethod: string | null;
    source: DiscountSource;
    promoCategory: DiscountCategory;
    issuerType: IssuerType;
  }[],
  basePrice: number
): TncHighLight {
  const isApplied = appliedWinners.some((winner) => winner.id === candidate.id);

  if (candidate.promoCategory === "FREE_SHIPPING") {
    /**
     *  Additional logic for later, but for now, it defaults to uncombinable
     */
    return "UNCOMBINABLE";
  }

  if (isApplied) return "DEFAULT";
  if (candidate.minPurchase > basePrice) return "MIN_PURCHASE";
  if (candidate.requiresPaymentMethod) return "PAYMENT";

  const isBlockedByAppliedWinner = isBlockedByAppliedWinners(
    candidate,
    appliedWinners
  );

  if (isBlockedByAppliedWinner) return "UNCOMBINABLE";
  return "DEFAULT";
}

function getVoucherIssuerName(voucher: { issuerType: IssuerType }) {
  if (voucher.issuerType === "MERCHANT") {
    return "MERCHANT";
  }

  return "GoodGood's Special";
}

function isVoucher(promo: { source: DiscountSource }) {
  return promo.source === "VOUCHER";
}

function compareByApply(a: { isApplied: boolean }, b: { isApplied: boolean }) {
  if (a.isApplied === b.isApplied) return 0;
  return a.isApplied ? -1 : 1;
}

function toSpecificationsDTO(
  attributeTemplates: RawProduct["category"]["attributeTemplates"]
): Specification[] {
  return attributeTemplates.map((attr) => {
    return {
      name: attr.name,
      value: attr.productValues[0]?.value ?? "-",
    };
  });
}

function toVoucherDTO(
  voucher: RawPromo,
  appliedPromotions: RawPromo[],
  basePrice: number
): Voucher {
  const label = generateProductVoucherLabel(voucher);
  const minPurchaseLabel = generateVoucherMinPurchaseLabel(voucher);
  const isApplied = appliedPromotions.some(
    (winner) => winner.id === voucher.id
  );

  return {
    id: voucher.id,
    endDate: voucher.endDate.toISOString(),
    imageUrl: getVoucherImageUrl({
      promoCategory: voucher.promoCategory,
      issuerType: voucher.issuerType,
      partner: voucher.partner ?? null,
    }),
    discountType: voucher.type,
    issuer: getVoucherIssuerName(voucher),
    label,
    minPurchaseLabel,
    tncHighlighted: deriveTncHighlight(voucher, appliedPromotions, basePrice),
    maxDiscount: voucher.maxDiscount,
    minPurchase: voucher.minPurchase,
    minPurchaseType: voucher.minPurchaseType,
    value: voucher.value,
    isApplied,
  };
}

function toShippingVoucher(
  voucher: RawPromo,
  appliedPromotions: RawPromo[],
  basePrice: number
): ShippingVoucher {
  return {
    id: voucher.id,
    minPurchaseLabel: generateVoucherMinPurchaseLabel(voucher),
    isApplied: false,
    tncHighlighted: deriveTncHighlight(voucher, appliedPromotions, basePrice),
    minPurchaseType: voucher.minPurchaseType,
    endDate: voucher.endDate.toISOString(),
    imageUrl: getVoucherImageUrl({
      promoCategory: voucher.promoCategory,
      issuerType: voucher.issuerType,
      partner: voucher.partner ?? null,
    }),
    issuer: getVoucherIssuerName(voucher),
    label: generateShippingVoucherLabel(voucher),
    minPurchase: voucher.minPurchase,
    maxDiscount: voucher.maxDiscount ?? 0,
    discountType: voucher.type,
    value: voucher.value,
  };
}

function toProductOptionDTO(options: RawProductOptions): Option[] {
  return options.map((option) => {
    return {
      id: option.id,
      name: option.name,
      values: option.values.map((value): OptionValue => {
        return {
          id: value.id,
          value: value.value,
        };
      }),
    };
  });
}

export default async function getProducDetail(
  productId: string,
  userId: string | null,
  variantId: string | null
): Promise<ProductDetail | null> {
  const rawCart = await findProductById(productId, userId);

  if (!rawCart) return rawCart;

  let defaultVariant = rawCart.variants.find(
    (variant) => variant.id === variantId
  );
  defaultVariant =
    defaultVariant ||
    resolveDefaultVariant(
      rawCart.variants.map((variant) => ({
        ...variant,
        promoCount: variant._count.promotion,
      }))
    ).variant;

  const categoryIds = filterCategoryHierarchyIds(rawCart.category);
  const variantIds = rawCart.variants.map((variant) => variant.id);
  const merchantIds = [rawCart.merchantId];

  const [reviewAggregate, productPromos, shippingPromos] = await Promise.all([
    getReviewAggregate(productId, { avg: true }),
    findActiveProductPromotions(variantIds, categoryIds, merchantIds, userId),
    findActiveShippingPromotions({
      userId,
      variantIds,
      categoryIds,
      merchantIds,
    }),
  ]);

  const breadcrumbs = await getProductBreadcrumbs(
    rawCart.category.id,
    rawCart.name,
    rawCart.slug
  );

  const isFavorited = rawCart.isFavoritedByUser;

  const rating: Rating = {
    avgRating: reviewAggregate._avg.rating ?? 0,
    reviewCount: reviewAggregate._count._all,
  };

  const specifications = toSpecificationsDTO(
    rawCart.category.attributeTemplates
  );

  let voucherApplied = false;
  let hasPromotion = false;

  const variants = rawCart.variants.map((variant): Variant => {
    const basePrice = variant.price;
    const matchTarget = {
      id: variant.id,
      variantId: variant.id,
      merchantId: rawCart.merchantId,
      categoryIds,
    };

    const {
      item: evaluatedItem,
      flashSaleWinners,
      voucherWinners,
    } = evaluateItemEstimate({
      item: {
        ...matchTarget,
        unitPrice: variant.price,
      },
      promotions: productPromos,
    });

    const promotionBreakdown = buildPriceBreakdown({
      appliedFlashSale: evaluatedItem.appliedFlashSale,
      appliedVouchers: evaluatedItem.appliedVouchers,
      lineFinalPrice: evaluatedItem.linePrice.lineFinalPrice,
      lineOriginalPrice: evaluatedItem.linePrice.lineOriginalPrice,
    });

    const appliedPromotions: RawPromo[] = [
      ...flashSaleWinners,
      ...voucherWinners.map((w) => w.promotion),
    ];

    const rawPricePromos = productPromos.filter((promo) =>
      matchesPromotionRestrictions(promo, matchTarget)
    );
    const rawShippingPromos = shippingPromos.filter((promo) =>
      matchesPromotionRestrictions(promo, matchTarget)
    );

    const shippingVouchers = rawShippingPromos.map((voucher) =>
      toShippingVoucher(voucher, appliedPromotions, basePrice)
    );

    const vouchers = rawPricePromos
      .filter(isVoucher)
      .map((voucher) => toVoucherDTO(voucher, appliedPromotions, basePrice))
      .sort(compareByApply);

    if (evaluatedItem.hasPromotion) hasPromotion = true;
    if (evaluatedItem.hasVoucher) voucherApplied = true;

    const optionValueIds = variant.optionValues.map(
      (optionValue) => optionValue.optionValueId
    );

    const isDefault = defaultVariant.id === variant.id;

    return {
      price: evaluatedItem.price,
      stock: variant.stock,
      promotionBreakdown,
      shippingVouchers,
      vouchers,
      id: variant.id,
      sku: variant.sku,
      optionValueIds,
      isDefault,
      voucherApplied: evaluatedItem.hasVoucher,
      hasPromotion: evaluatedItem.hasPromotion,
    };
  });

  const options = toProductOptionDTO(rawCart.options);

  return {
    id: rawCart.id,
    defaultVariantId: defaultVariant.id,
    voucherApplied: voucherApplied,
    imageUrls: rawCart.imageUrls,
    name: rawCart.name,
    sold: rawCart.sold,
    slug: rawCart.slug,
    rating,
    isFavorited,
    favoriteCount: rawCart.favoriteCount,
    categories: breadcrumbs,
    description: rawCart.description,
    specifications,
    variants,
    options,
    hasPromotion: hasPromotion,
  };
}
