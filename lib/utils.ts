import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type CurrencyNotation = "standard" | "scientific" | "engineering" | "compact";

const formatterCache = new Map<string, Intl.NumberFormat>();

function getFormatter(
  locale: string,
  currency: string,
  notation: CurrencyNotation
): Intl.NumberFormat {
  const key = `${locale}:${currency}:${notation}`;
  let formatter = formatterCache.get(key);

  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: notation === "compact" ? 1 : 0,
      notation,
    });
    formatterCache.set(key, formatter);
  }

  return formatter;
}

export function formatCurrency(
  amount: number,
  currency: string = "IDR",
  locale: string = "id-ID",
  notation: CurrencyNotation = "standard"
): string {
  const formatted = getFormatter(locale, currency, notation).format(amount);

  return formatted.replace(/^(-?[^\d\s-]+)\s+/, "$1");
}

export type CurrencyParts = {
  sign: string;
  currency: string;
  value: string;
};

export function formatCurrencyParts(
  amount: number,
  currency: string = "IDR",
  locale: string = "id-ID",
  notation: CurrencyNotation = "standard"
): CurrencyParts {
  const parts = getFormatter(locale, currency, notation).formatToParts(amount);

  let sign = "";
  let currencySymbol = "";
  let numericValue = "";

  for (const part of parts) {
    if (part.type === "minusSign" || part.type === "plusSign") {
      sign += part.value;
    } else if (part.type === "currency") {
      currencySymbol += part.value;
    } else if (part.type !== "literal" || numericValue.length > 0) {
      numericValue += part.value;
    }
  }

  return {
    sign,
    currency: currencySymbol,
    value: numericValue,
  };
}

export const formatSecondsToMMSS = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};
