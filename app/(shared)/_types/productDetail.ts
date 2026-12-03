import type {
  DiscountType,
  MinPurchaseType,
  PromotionBreakdown,
} from "@/features/promotion";
import type { Option, OptionValue, Price } from "@/types/catalog";
import { Category } from "./category";

export type { Option, OptionValue, Price };

export type Specification = { name: string; value: string };

export type TncHighLight =
  | "MIN_PURCHASE"
  | "PAYMENT"
  | "DEFAULT"
  | "UNCOMBINABLE";

export type Voucher = {
  id: string;
  imageUrl: string;
  label: string;
  minPurchase: number;
  minPurchaseType: MinPurchaseType;
  minPurchaseLabel: string;
  issuer: string;
  discountType: DiscountType;
  value: number;
  endDate: string;
  tncHighlighted: TncHighLight;
  maxDiscount: number | null;
  isApplied: boolean;
};

export type ShippingVoucher = {
  id: string;
  imageUrl: string;
  label: string;
  minPurchase: number;
  minPurchaseLabel: string;
  issuer: string;
  discountType: DiscountType;
  endDate: string;
  value: number;
  maxDiscount: number;
  tncHighlighted: TncHighLight;
  minPurchaseType: MinPurchaseType;
  isApplied: boolean;
};

export type Rating = {
  reviewCount: number;
  avgRating: number;
};

export type ProductDetail = {
  id: string;
  name: string;
  slug: string;
  sold: number;
  description: string;
  isFavorited: boolean;
  specifications: Specification[];
  favoriteCount: number;
  categories: Category[];
  imageUrls: string[];
  options: Option[];
  rating: Rating;
  variants: Variant[];
  voucherApplied: boolean;
  hasPromotion: boolean;
  defaultVariantId: string;
};

export type Variant = {
  id: string;
  sku: string;
  shippingVouchers: ShippingVoucher[];
  price: Price;
  promotionBreakdown: PromotionBreakdown;
  vouchers: Voucher[];
  stock: number;
  voucherApplied: boolean;
  hasPromotion: boolean;
  optionValueIds: string[];
  isDefault: boolean;
};
