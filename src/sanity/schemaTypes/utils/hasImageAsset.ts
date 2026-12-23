export function hasImageAsset(
  value: unknown
): boolean {
  if (
    typeof value !== "object" ||
    value === null ||
    !("asset" in value)
  ) {
    return false;
  }

  const asset = value.asset;

  return (
    typeof asset === "object" &&
    asset !== null &&
    "_ref" in asset &&
    typeof asset._ref === "string" &&
    asset._ref.length > 0
  );
}