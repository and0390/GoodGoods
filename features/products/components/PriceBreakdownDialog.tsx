"use client";

import { ProductDetail, Variant } from "@/app/(shared)/_types/productDetail";
import { Button } from "@/components/ui/button";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import {
  Credenza,
  CredenzaBody,
  CredenzaClose,
  CredenzaContent,
  CredenzaDescription,
  CredenzaFooter,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import React from "react";
import RenderPrice from "./RenderPrice";

export default function PriceBreakdownDialog({
  className,
  variant,
}: {
  variant: Variant;
  className?: string;
}) {
  return (
    <Credenza>
      <CredenzaTrigger asChild>
        <ButtonPrimitive2 className={cn("w-fit", className)}>
          <RenderPrice
            hasPromotion={variant.hasPromotion}
            priceBreakdown={variant.price}
            voucherApplied={variant.voucherApplied}
          />
        </ButtonPrimitive2>
      </CredenzaTrigger>
      <CredenzaContent className="z-100 lg:max-w-xl">
        <CredenzaHeader>
          <CredenzaTitle>Price detail</CredenzaTitle>
          <CredenzaDescription className="sr-only">
            Price detail modal
          </CredenzaDescription>
        </CredenzaHeader>
        <CredenzaBody className="flex w-full flex-col gap-4">
          {variant.promotionBreakdown.detailList.map(
            ({ id, amountLabel, title }) => {
              const isFinalPrice = id === "FINAL_PRICE";
              const isOriginalPrice = id === "ORIGINAL_PRICE";
              const isPromotion = !isFinalPrice && !isOriginalPrice;
              return (
                <React.Fragment key={id}>
                  {isFinalPrice && <Separator />}
                  <div className="flex w-full justify-between" key={id}>
                    <p
                      className={cn(
                        "text-sm font-normal",
                        isFinalPrice && "font-bold"
                      )}
                    >
                      {title}
                    </p>
                    <p
                      className={cn(
                        "text-sm font-normal",
                        (isFinalPrice || isOriginalPrice) && "font-bold",
                        isPromotion && "text-muted-foreground",
                        isFinalPrice && "text-primary"
                      )}
                    >
                      {amountLabel}
                    </p>
                  </div>
                </React.Fragment>
              );
            }
          )}
          <p className="text-xs text-muted-foreground">
            You can see the final price and total savings at checkout.
          </p>
        </CredenzaBody>
        <CredenzaFooter className="lg:hidden">
          <CredenzaClose asChild>
            <Button className="h-12">Ok</Button>
          </CredenzaClose>
        </CredenzaFooter>
      </CredenzaContent>
    </Credenza>
  );
}
