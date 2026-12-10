"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SearchEdit {
  value: string;
  baseSearch: string;
  visibleSearch: string;
  pathname: string;
}

function getBrowserSearch() {
  return new URLSearchParams(window.location.search).get("search") ?? "";
}

export function useCatalogSearch(urlSearch: string, onCommit: (value: string) => void, delay = 400) {
  const [edit, setEdit] = useState<SearchEdit | null>(null);
  const pendingEdit = useRef<SearchEdit | null>(null);
  const timer = useRef<number | null>(null);
  const commit = useRef(onCommit);

  useEffect(() => {
    commit.current = onCommit;
  }, [onCommit]);

  const cancelTimer = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  }, []);

  useEffect(() => {
    const request = pendingEdit.current;
    if (request && urlSearch !== request.baseSearch && urlSearch !== request.visibleSearch) {
      cancelTimer();
      pendingEdit.current = null;
    }
  }, [urlSearch, cancelTimer]);

  const cancel = useCallback(() => {
    cancelTimer();
    pendingEdit.current = null;
    setEdit(null);
  }, [cancelTimer]);

  useEffect(() => {
    window.addEventListener("popstate", cancel);
    window.addEventListener("pagehide", cancel);
    return () => {
      window.removeEventListener("popstate", cancel);
      window.removeEventListener("pagehide", cancel);
      cancel();
    };
  }, [cancel]);

  // A rendered URL change supersedes the draft immediately, even before effects run.
  if (edit && edit.baseSearch !== urlSearch && edit.visibleSearch !== urlSearch) setEdit(null);

  function stage(value: string) {
    cancelTimer();
    const baseSearch = getBrowserSearch();
    const next = value === baseSearch && value === urlSearch
      ? null
      : { value, baseSearch, visibleSearch: urlSearch, pathname: window.location.pathname };
    pendingEdit.current = next;
    setEdit(next);
    return next;
  }

  function reset(value?: string) {
    if (value === undefined || value === urlSearch) cancel();
    else stage(value);
  }

  function change(value: string) {
    const request = stage(value);
    if (!request || request.value === request.baseSearch) return;

    timer.current = window.setTimeout(() => {
      timer.current = null;
      if (
        pendingEdit.current !== request ||
        window.location.pathname !== request.pathname ||
        getBrowserSearch() !== request.baseSearch
      ) return;

      commit.current(request.value);
      if (request.value === request.visibleSearch) setEdit(null);
    }, delay);
  }

  const pending = edit !== null &&
    (edit.baseSearch === urlSearch || edit.visibleSearch === urlSearch) &&
    (edit.value !== urlSearch || edit.baseSearch !== urlSearch);

  return {
    draft: pending ? edit.value : urlSearch,
    pending,
    change,
    reset,
    cancel,
    isPending: () => {
      const request = pendingEdit.current;
      return request !== null && request.value !== request.baseSearch &&
        request.pathname === window.location.pathname && request.baseSearch === getBrowserSearch();
    },
  };
}
