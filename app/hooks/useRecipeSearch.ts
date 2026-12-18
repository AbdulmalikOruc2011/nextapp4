"use client";

import useSWR from "swr";
import { fetcher } from "../lib/fetcher";
import type { RecipesResponse } from "../types/recipe";

const BASE_URL =
  process.env.NEXT_PUBLIC_RECIPES_API_URL ?? "https://dummyjson.com/recipes";

export function useRecipeSearch(query: string, page: number, pageSize = 9) {
  const skip = (page - 1) * pageSize;
  const trimmed = query.trim();
  const url = trimmed
    ? `${BASE_URL}/search?q=${encodeURIComponent(trimmed)}&limit=${pageSize}&skip=${skip}`
    : `${BASE_URL}?limit=${pageSize}&skip=${skip}`;

  const { data, error, isLoading, isValidating, mutate } = useSWR<RecipesResponse>(
    url,
    (target: string) => fetcher<RecipesResponse>(target),
    {
      keepPreviousData: true,
      revalidateOnFocus: true,
      dedupingInterval: 10000,
    }
  );

  return {
    recipes: data?.recipes ?? [],
    total: data?.total ?? 0,
    error: error ? (error instanceof Error ? error.message : "Search failed") : null,
    isLoading,
    isValidating,
    mutate,
  };
}