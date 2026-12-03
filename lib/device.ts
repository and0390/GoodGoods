import { headers } from "next/headers";
import "server-only";

export const DEVICE_HEADERS_NAME = "x-device-type";

export type DeviceType = "desktop" | "mobile" | "tablet" | (string & {});

export async function getDeviceInfo(customHeaders?: Headers) {
  const headersList = customHeaders ?? (await headers());
  const type =
    (headersList.get(DEVICE_HEADERS_NAME) as DeviceType) ?? "desktop";

  return {
    type,
    isDesktop: type === "desktop",
    isMobile: type === "mobile",
    isTablet: type === "tablet",
  };
}
