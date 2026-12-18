"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Recipe } from "../types/recipe";
import Button from "./Button";
import { useFavorites } from "./FavoritesProvider";
import RecipeCard from "./RecipeCard";

const BASE_URL =
  process.env.NEXT_PUBLIC_RECIPES_API_URL ?? "https://dummyjson.com/recipes";

export default function FavoritesClient() {
  const { favorites } = useFavorites();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (favorites.length === 0) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoading(true);
    }, 0);

    Promise.all(
      favorites.map((id) =>
        fetch(`${BASE_URL}/${id}`, { signal: controller.signal }).then((r) =>
          r.ok ? (r.json() as Promise<Recipe>) : null
        )
      )
    )
      .then((items) => {
        clearTimeout(timer);
        if (controller.signal.aborted) return;
        setRecipes(items.filter((item): item is Recipe => item !== null));
        setLoading(false);
      })
      .catch((err: unknown) => {
        clearTimeout(timer);
        if (err instanceof Error && err.name === "AbortError") return;
        setLoading(false);
      });

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [favorites]);

  if (favorites.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-4">
        <p className="text-muted">No favorite recipes saved yet.</p>
        <Link href="/recipes">
          <Button variant="primary">Explore Recipes</Button>
        </Link>
      </div>
    );
  }

  const visibleRecipes = recipes.filter((item) => favorites.includes(item.id));

  if (loading && visibleRecipes.length === 0) {
    return <div className="h-64 rounded-2xl bg-slate-200/70 animate-pulse" />;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {visibleRecipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}