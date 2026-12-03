import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import {
  type DefaultError,
  type DefinedInitialDataOptions,
  type DefinedUseQueryResult,
  type UndefinedInitialDataOptions,
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import type { Cart } from "../domain/types";
import { cartKeys } from "../utils/cartKeys";

type CartQueryKey = typeof cartKeys.cart;
type CartQueryData = Cart | null;

type PickedOptionKeys =
  | "enabled"
  | "initialData"
  | "gcTime"
  | "staleTime"
  | "refetchOnMount";

type DefinedCartQueryOptions<TError, TData> = Pick<
  DefinedInitialDataOptions<CartQueryData, TError, TData, CartQueryKey>,
  PickedOptionKeys
> & {
  select?: (data: CartQueryData) => TData;
};

type UndefinedCartQueryOptions<TError, TData> = Pick<
  UndefinedInitialDataOptions<CartQueryData, TError, TData, CartQueryKey>,
  PickedOptionKeys
> & {
  select?: (data: CartQueryData) => TData;
};

type BaseCartQueryOptions<TError, TData> = Pick<
  UseQueryOptions<CartQueryData, TError, TData, CartQueryKey>,
  PickedOptionKeys
> & {
  select?: (data: CartQueryData) => TData;
};

export async function fetchCart(signal?: AbortSignal): Promise<Cart | null> {
  const { body } = apiSchema.parse(
    await fetcher.get("/api/cart", { signal })
  );
  return (body as Cart | null) ?? null;
}

export function useCartQuery<TError = DefaultError, TData = CartQueryData>(
  options: DefinedCartQueryOptions<TError, TData>
): DefinedUseQueryResult<NoInfer<TData>, TError>;

export function useCartQuery<TError = DefaultError, TData = CartQueryData>(
  options?: UndefinedCartQueryOptions<TError, TData>
): UseQueryResult<NoInfer<TData>, TError>;

export function useCartQuery<TError = DefaultError, TData = CartQueryData>(
  options?: BaseCartQueryOptions<TError, TData>
): UseQueryResult<NoInfer<TData>, TError>;

export function useCartQuery<TError = DefaultError, TData = CartQueryData>(
  options?:
    | BaseCartQueryOptions<TError, TData>
    | DefinedCartQueryOptions<TError, TData>
    | UndefinedCartQueryOptions<TError, TData>
):
  | UseQueryResult<NoInfer<TData>, TError>
  | DefinedUseQueryResult<NoInfer<TData>, TError> {
  return useQuery<CartQueryData, TError, TData, CartQueryKey>({
    queryKey: cartKeys.cart,
    queryFn: ({ signal }) => fetchCart(signal),
    staleTime: 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    ...options,
  });
}
