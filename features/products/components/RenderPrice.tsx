import { cn, formatCurrency } from "@/lib/utils";
import TicketChecklist from "./TicketChecklist";

// type SelectedVariantPrice = {
//   price: {
//     finalPrice: number;
//     originalPrice: number;
//     totalDiscountPercent: number;
//   };
//   voucherApplied: boolean;
//   hasPromotion: boolean;
// };

// type VariantPriceRangeInfo = {
//   minFinalPrice: number;
//   maxFinalPrice: number;
//   minOriginalPrice: number;
//   maxOriginalPrice: number;
//   maxDiscountPercent: number;
// };

// type AllVariantPrice = {
//   priceRange: VariantPriceRangeInfo;
//   voucherApplied: boolean;
//   hasPromotion: boolean;
// };

// type RenderPriceProps = {
//   selectedVariant?: SelectedVariantPrice | null;
//   allVariantPrice: AllVariantPrice;
// };

// function formatPriceRange(minPrice: number, maxPrice: number) {
//   if (minPrice === maxPrice) {
//     return formatCurrency(minPrice);
//   }

//   return `${formatCurrency(minPrice)} - ${formatCurrency(maxPrice)}`;
// }

// function formatOriginalPrice(minPrice: number, maxPrice: number) {
//   if (minPrice === maxPrice) {
//     return formatCurrency(minPrice);
//   }

//   return null;
// }

// export function formatDiscountPercent({
//   discountPercent,
//   hasPromotion,
//   minPrice,
//   maxPrice,
// }: {
//   discountPercent: number;
//   hasPromotion: boolean;
//   minPrice: number;
//   maxPrice: number;
// }) {
//   const prefix = hasPromotion && minPrice !== maxPrice ? "Up To " : "";

//   return `${prefix}${Math.ceil(discountPercent)}%`;
// }

// export default function RenderPrice({
//   selectedVariant,
//   allVariantPrice,
// }: RenderPriceProps) {
//   const hasVariantSelected = !!selectedVariant;

//   const finalPriceText = hasVariantSelected
//     ? formatCurrency(selectedVariant.price.finalPrice)
//     : formatPriceRange(
//         allVariantPrice.priceRange.minFinalPrice,
//         allVariantPrice.priceRange.maxFinalPrice
//       );

//   const originalPriceText = hasVariantSelected
//     ? formatCurrency(selectedVariant.price.originalPrice)
//     : formatOriginalPrice(
//         allVariantPrice.priceRange.minOriginalPrice,
//         allVariantPrice.priceRange.maxOriginalPrice
//       );

//   const hasPromotion = hasVariantSelected
//     ? selectedVariant.hasPromotion
//     : allVariantPrice.hasPromotion;

//   const isVoucherApplied = hasVariantSelected
//     ? selectedVariant.voucherApplied
//     : allVariantPrice.voucherApplied;

//   const discountPercent = hasVariantSelected
//     ? `${Math.ceil(selectedVariant.price.totalDiscountPercent)}%`
//     : formatDiscountPercent({
//         discountPercent: allVariantPrice.priceRange.maxDiscountPercent,
//         hasPromotion,
//         minPrice: allVariantPrice.priceRange.minFinalPrice,
//         maxPrice: allVariantPrice.priceRange.maxFinalPrice,
//       });

//   if (hasPromotion) {
//     return (
//       <div
//         data-slot="price"
//         className="my-6 flex w-fit flex-wrap items-center gap-2"
//       >
//         <p
//           data-slot="price-value"
//           className={cn(
//             "flex-none truncate text-3xl font-semibold",
//             isVoucherApplied && "text-primary"
//           )}
//         >
//           {finalPriceText}
//         </p>

//         {isVoucherApplied && (
//           <TicketChecklist
//             data-slot="price-voucher"
//             className="h-6 w-6 text-primary"
//           />
//         )}

//         {originalPriceText && (
//           <p
//             data-slot="price-original"
//             className="truncate text-lg font-normal text-muted-foreground/60 line-through"
//           >
//             {originalPriceText}
//           </p>
//         )}

//         <div
//           data-slot="price-discount"
//           className="rounded-sm bg-destructive/10 px-1.5 py-0.5 text-xs font-semibold text-destructive"
//         >
//           {discountPercent}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div data-slot="price" className="my-6 flex items-center gap-2">
//       <p className="text-3xl font-semibold" data-slot="price-original">
//         {finalPriceText}
//       </p>
//     </div>
//   );
// }

// type SelectedVariantPrice = {
//   finalPrice: number;
//   originalPrice: number;
//   totalDiscountPercent: number;
//   voucherApplied?: boolean;
// };

export default function RenderPrice({
  priceBreakdown,
  voucherApplied,
  hasPromotion,
}: {
  priceBreakdown: {
    finalPrice: number;
    originalPrice: number;
    totalDiscountPercent: number;
  };
  voucherApplied: boolean;
  hasPromotion: boolean;
}) {
  const { finalPrice, originalPrice } = priceBreakdown;

  if (hasPromotion) {
    return (
      <div data-slot="price" className="my-6 flex w-fit items-center gap-1">
        <p
          data-slot="price-value"
          className={cn(
            "flex-none truncate text-3xl font-semibold",
            voucherApplied && "text-primary"
          )}
        >
          {formatCurrency(finalPrice)}
        </p>
        {voucherApplied && (
          <TicketChecklist data-slot="price-voucher" className="text-primary" />
        )}
        <p
          data-slot="price-original"
          className="truncate text-lg font-normal text-muted-foreground/60 line-through"
        >
          {formatCurrency(originalPrice)}
        </p>
        <div
          data-slot="price-discount"
          className="rounded-sm bg-destructive/10 px-1 text-sm text-destructive"
        >
          {Math.ceil(priceBreakdown.totalDiscountPercent)}%
        </div>
      </div>
    );
  }

  return (
    <p data-slot="price" className="my-6 text-3xl font-semibold">
      {formatCurrency(originalPrice)}
    </p>
  );
}
