export default function encodeVariantKey(optionValueIds: string[]) {
  return [...optionValueIds].sort().join("|");
}
