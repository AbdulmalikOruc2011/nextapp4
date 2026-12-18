import { fetcher } from "../lib/fetcher";
import type { Recipe, RecipesResponse } from "../types/recipe";

const BASE_URL =
  process.env.NEXT_PUBLIC_RECIPES_API_URL ?? "https://dummyjson.com/recipes";

export async function getRecipes(limit = 30, skip = 0): Promise<RecipesResponse> {
  return fetcher<RecipesResponse>(`${BASE_URL}?limit=${limit}&skip=${skip}`, {
    next: { revalidate: 300 },
  });
}

export async function getPopularRecipes(limit = 6): Promise<RecipesResponse> {
  return fetcher<RecipesResponse>(
    `${BASE_URL}?limit=${limit}&sortBy=rating&order=desc`,
    { next: { revalidate: 300 } }
  );
}

export async function getRecipeById(id: string): Promise<Recipe | null> {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, {
    next: { revalidate: 300 },
  });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Failed to load recipe ${id}`);
  }
  return response.json() as Promise<Recipe>;
}

export async function searchRecipes(
  query: string,
  limit = 9,
  skip = 0
): Promise<RecipesResponse> {
  const encoded = encodeURIComponent(query.trim());
  return fetcher<RecipesResponse>(
    `${BASE_URL}/search?q=${encoded}&limit=${limit}&skip=${skip}`
  );
}

export async function getRecipeTags(): Promise<string[]> {
  return fetcher<string[]>(`${BASE_URL}/tags`, {
    next: { revalidate: 3600 },
  });
}