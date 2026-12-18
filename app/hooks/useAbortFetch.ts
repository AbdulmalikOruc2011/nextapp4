"use client";

import { useEffect, useState } from "react";

interface AbortFetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useAbortFetch<T>(url: string | null): AbortFetchState<T> {
  const [state, setState] = useState<AbortFetchState<T>>({
    data: null,
    loading: Boolean(url),
    error: null,
  });

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then((json: T) => {
        setState({ data: json, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setState({
          data: null,
          loading: false,
          error: err instanceof Error ? err.message : "Failed to fetch",
        });
      });

    return () => controller.abort();
  }, [url]);

  return state;
}