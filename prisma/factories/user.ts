import { Prisma } from "@/app/generated/prisma/client";
import { faker } from "@faker-js/faker";
import { createId } from "@paralleldrive/cuid2";

export function makeUser(index: number = 0): Prisma.UserCreateManyInput {
  const name =
    faker.number.int({ min: 1, max: 100 }) <= 50
      ? faker.person.fullName()
      : faker.person.firstName();

  const emailName = name.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const uniqueTag = `${index}${faker.number.int({ min: 10, max: 999 })}`;

  const domains = [
    "gmail.com",
    "yahoo.com",
    "outlook.com",
    "hotmail.com",
    "icloud.com",
  ];
  const domain = faker.helpers.arrayElement(domains);
  const email = `${emailName}.${uniqueTag}@${domain}`;
  const emailVerified = faker.number.int({ min: 1, max: 100 }) <= 50;

  const imageType = faker.helpers.weightedArrayElement([
    { value: "avatar", weight: 45 },
    { value: "image", weight: 35 },
    { value: "none", weight: 20 },
  ]);

  const imageUrl =
    imageType === "avatar"
      ? faker.image.avatar()
      : imageType === "image"
        ? faker.image.url()
        : null;

  return {
    id: createId(),
    name,
    email,
    emailVerified,
    image: imageUrl,
  };
}

export function makeUsers(limit: number = 50): Prisma.UserCreateManyInput[] {
  const loginableUser: Prisma.UserCreateManyInput = {
    id: "loginable_1",
    email: "andreas.dev@gmail.com",
    name: "Andreas Jhon",
    emailVerified: true,
    image: null,
  };

  const generatedUsers = Array.from({ length: limit }, (_, i) =>
    makeUser(i + 1)
  );

  return [loginableUser, ...generatedUsers];
}
