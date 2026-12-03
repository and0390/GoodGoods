import "server-only";
import { getSessionCached } from "@/app/(shared)/_lib/getSessionCached";
import getFavoriteProductsFeed from "../services/getFavoriteProductsFeed";
import FavoriteProductsSection from "./FavoriteProductsSection";

export default async function FavoriteProductsStreamer() {
  const session = await getSessionCached();
  const favoriteProducts = getFavoriteProductsFeed(session?.user.id ?? null, 5);

  return <FavoriteProductsSection products={favoriteProducts} />;
}
