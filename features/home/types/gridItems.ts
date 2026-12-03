import { ProductPreview } from "@/app/(shared)/_types/product";

export type GridItem =
  | {
      type: "item";
      id: string;
      data: ProductPreview;
    }
  | {
      type: "skeleton";
      id: string;
      data: null;
    };
