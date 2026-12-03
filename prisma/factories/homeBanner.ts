import { Prisma } from "@/app/generated/prisma/client";

export function makeHomeBanners(): Prisma.BannerCreateManyInput[] {
  const bannerItems = [
    { publicId: "banner-3_wco4xy", priority: 1, title: "cheaper transaction" },
    {
      publicId: "banner-1_psamz3",
      priority: 2,
      title: "let's shop on GoodGoods!",
    },
    {
      publicId: "banner-2_yajqyd",
      priority: 3,
      title: "Too lazy to shop at the mall?",
    },
  ];

  return bannerItems.map(({ priority, publicId, title }) => ({
    imageId: publicId,
    title,
    order: priority,
  }));
}
