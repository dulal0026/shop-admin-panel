export function getSelectionState(ids: readonly number[], selectedIds: ReadonlySet<number>) {
  const uniqueIds = new Set(ids);
  let selectedCount = 0;
  for (const id of uniqueIds) {
    if (selectedIds.has(id)) selectedCount++;
  }

  return {
    selectedCount,
    allSelected: uniqueIds.size > 0 && selectedCount === uniqueIds.size,
    someSelected: selectedCount > 0 && selectedCount < uniqueIds.size,
  };
}

export function updateSelection(
  selectedIds: ReadonlySet<number>,
  ids: readonly number[],
  checked: boolean,
): Set<number> {
  const next = new Set(selectedIds);
  for (const id of ids) {
    if (checked) next.add(id);
    else next.delete(id);
  }
  return next;
}

export function pruneSelection(selectedIds: ReadonlySet<number>, validIds: ReadonlySet<number>): Set<number> {
  return new Set([...selectedIds].filter((id) => validIds.has(id)));
}
