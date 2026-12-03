import { Prisma, Product } from "@/app/generated/prisma/client";
import { faker } from "@faker-js/faker";
import {
  negativeReviews,
  neutralReviews,
  positiveReviews,
} from "../constants/mockReviews";

const REVIEW_SEED_CONFIG = {
  reviewCountRange: { min: 10, max: 45 },
  voterCountRangePerReview: { min: 10, max: 30 },
} as const;

const FOUR_STAR_POOL = [...positiveReviews, ...neutralReviews];

export type ReviewableProduct = Pick<Product, "id" | "imageUrls">;

export function makeReview(
  product: ReviewableProduct,
  userId: string,
  helpfulCount: number = 0
): Prisma.ReviewCreateManyInput {
  const id = `rev-${product.id.replace("prod-", "")}-${userId.replace("usr-", "")}`;

  const rand = faker.number.int({ min: 1, max: 100 });
  let rating = 5;
  let content = "";

  if (rand <= 55) {
    rating = 5;
    content = faker.helpers.arrayElement(positiveReviews);
  } else if (rand <= 80) {
    rating = 4;
    content = faker.helpers.arrayElement(FOUR_STAR_POOL);
  } else if (rand <= 92) {
    rating = 3;
    content = faker.helpers.arrayElement(neutralReviews);
  } else {
    rating = faker.helpers.arrayElement([1, 2]);
    content = faker.helpers.arrayElement(negativeReviews);
  }

  let imageUrl: string | null = null;
  if (
    product.imageUrls.length > 0 &&
    faker.number.int({ min: 1, max: 10 }) === 1
  ) {
    imageUrl = faker.helpers.arrayElement(product.imageUrls);
  }

  return {
    id,
    productId: product.id,
    userId,
    rating,
    content,
    helpfulCount,
    imageUrls: imageUrl !== null ? [imageUrl] : [],
  };
}

export function makeProductReviewsData(
  product: ReviewableProduct,
  userIds: string[]
) {
  const reviews: Prisma.ReviewCreateManyInput[] = [];
  const reviewHelpfuls: Prisma.ReviewHelpfulCreateManyInput[] = [];

  const reviewerCount = Math.min(
    userIds.length,
    faker.number.int(REVIEW_SEED_CONFIG.reviewCountRange)
  );
  const selectedUsers = faker.helpers.arrayElements(userIds, reviewerCount);

  for (const userId of selectedUsers) {
    const isChosenVoter = faker.number.int({ min: 1, max: 100 }) <= 50;
    const votersForReview: string[] = [];

    if (isChosenVoter) {
      const voterCount = Math.min(
        userIds.length,
        faker.number.int(REVIEW_SEED_CONFIG.voterCountRangePerReview)
      );
      const sampledVoters = faker.helpers.arrayElements(userIds, voterCount);

      for (const voter of sampledVoters) {
        if (voter !== userId) {
          votersForReview.push(voter);
        }
      }
    }

    const review = makeReview(product, userId, votersForReview.length);
    reviews.push(review);

    for (const voter of votersForReview) {
      reviewHelpfuls.push({
        reviewId: review.id!,
        userId: voter,
      });
    }
  }

  return { reviews, reviewHelpfuls };
}
