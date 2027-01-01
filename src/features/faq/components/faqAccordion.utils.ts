/** Resolves which FAQ accordion item is open; "" means every answer is closed. */
export function resolveFaqOpenId(
  selectedId: string | null,
  itemIds: readonly string[],
  fallbackId: string,
): string {
  if (selectedId === null) return fallbackId;
  if (selectedId === "") return "";
  return itemIds.includes(selectedId) ? selectedId : fallbackId;
}
