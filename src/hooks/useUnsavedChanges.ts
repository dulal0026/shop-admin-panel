"use client";

import { useEffect, useRef } from "react";

export function useUnsavedChanges(isDirty: boolean) {
  const submitted = useRef(false);

  useEffect(() => {
    if (!isDirty) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      if (submitted.current) return;
      event.preventDefault();
      event.returnValue = true;
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  return {
    confirmNavigation: () =>
      !isDirty || submitted.current || window.confirm("Discard unsaved product changes?"),
    markSubmitted: () => {
      submitted.current = true;
    },
  };
}
