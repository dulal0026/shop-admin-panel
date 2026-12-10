"use client";

import { useState } from "react";

import { getSelectionState, pruneSelection, updateSelection } from "@/lib/product-selection";

export function useRowSelection() {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());

  function selectRows(ids: readonly number[], checked: boolean) {
    setSelectedIds((previous) => {
      const next = updateSelection(previous, ids, checked);
      return next.size === previous.size ? previous : next;
    });
  }

  function clearSelection() {
    setSelectedIds((previous) => previous.size > 0 ? new Set() : previous);
  }

  function reconcileSelection(validIds: ReadonlySet<number>) {
    setSelectedIds((previous) => {
      const next = pruneSelection(previous, validIds);
      return next.size === previous.size ? previous : next;
    });
  }

  return {
    selectedIds: selectedIds as ReadonlySet<number>,
    selectedCount: selectedIds.size,
    selectRow: (id: number, checked: boolean) => selectRows([id], checked),
    selectRows,
    clearSelection,
    isSelected: (id: number) => selectedIds.has(id),
    getRowSelectionState: (ids: readonly number[]) => getSelectionState(ids, selectedIds),
    reconcileSelection,
  };
}
