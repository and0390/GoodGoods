import { CarouselItem } from "@/components/ui/carousel";
import { CldImage } from "next-cloudinary";
import { ComponentProps } from "react";

export type BannerItem = {
  id: string;
  imageId: string;
  title: string;
};

export type CarouselItemListProps = {
  bannerList: BannerItem[];
} & ComponentProps<typeof CarouselItem>;

export const CarouselItemList = ({
  bannerList,
  ...props
}: CarouselItemListProps) => {
  return bannerList.map((banner) => (
    <CarouselItem key={banner.id} {...props}>
      <CldImage
        src={banner.imageId}
        width={1208}
        height={302}
        alt={banner.title}
        className="h-auto w-full rounded-sm object-cover sm:rounded-md"
      />
    </CarouselItem>
  ));
};
