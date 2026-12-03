import ProductTabs from "@/app/(main)/_components/tabs/ProductTabs";
import { getSessionCached } from "@/app/(shared)/_lib/getSessionCached";
import LazyRender from "@/components/LazyRender";
import { getDeviceInfo } from "@/lib/device";
import "server-only";
import ProductTabSkeleton from "./ProductTabSkeleton";

export default async function ProductTabsStreaming() {
  const { isDesktop } = await getDeviceInfo();
  const session = await getSessionCached().then(
    (session) => session && { name: session.user.name, id: session.user.id }
  );

  return (
    <LazyRender fallback={<ProductTabSkeleton />}>
      <ProductTabs session={session} isDesktopDevice={isDesktop} />
    </LazyRender>
  );
}
