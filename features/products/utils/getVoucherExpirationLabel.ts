import formatDate from "@/features/product-reviews/utils/formatDate";
import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  isPast,
} from "date-fns";

export function getVoucherExpirationLabel(expiredAt: string) {
  const date = new Date(expiredAt);

  if (isPast(date)) {
    return { isExpiring: true, date: "Expired" };
  }

  const days = differenceInDays(date, new Date());

  if (days > 7) {
    return { isExpiring: false, date: formatDate(expiredAt) };
  }

  if (days > 0) {
    return {
      isExpiring: true,
      date: `Expiring in ${days} ${days === 1 ? "day" : "days"}`,
    };
  }

  const hours = differenceInHours(date, new Date());

  if (hours > 0) {
    return {
      isExpiring: true,
      date: `Expiring in ${hours} ${hours === 1 ? "hour" : "hours"}`,
    };
  }

  const minutes = Math.max(1, differenceInMinutes(date, new Date()));

  return {
    isExpiring: true,
    date: `Expiring in ${minutes} ${minutes === 1 ? "min" : "mins"}`,
  };
}
