export type Price = {
  finalPrice: number;
  originalPrice: number;
  totalDiscountPercent: number;
};

export type OptionValue = {
  id: string;
  value: string;
};

export type Option = {
  id: string;
  name: string;
  values: OptionValue[];
};
