"use client";

import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "../types/recipe";
import Badge from "./Badge";
import Button from "./Button";
import { useFavorites } from "./FavoritesProvider";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(recipe.id);

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition hover:-translate-y-1">
      <div>
        <div className="relative aspect-16/10 w-full overflow-hidden">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge tone="orange">{recipe.cuisine}</Badge>
            <Badge tone="teal">{recipe.difficulty}</Badge>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(recipe.id)}
            aria-label="Toggle favorite"
            className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border text-sm transition ${
              saved
                ? "border-rose-500 bg-rose-600 text-white"
                : "border-white/40 bg-slate-950/65 text-white hover:bg-slate-950"
            }`}
          >
            {saved ? "♥" : "♡"}
          </button>
        </div>

        <div className="space-y-2 p-5">
          <h3 className="line-clamp-1 text-lg font-bold">{recipe.name}</h3>
          <div className="flex flex-wrap gap-3 text-xs text-muted">
            <span>Prep: {recipe.prepTimeMinutes}m</span>
            <span>{recipe.caloriesPerServing} kcal</span>
            <span>★ {recipe.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800 px-5 py-3.5">
        <Link href={`/recipes/${recipe.id}`}>
          <Button variant="outline" size="sm" className="w-full">
            View Details
          </Button>
        </Link>
      </div>
    </article>
  );
}