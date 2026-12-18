"use client";

import { useMemo, useState } from "react";
import type { Recipe } from "../types/recipe";
import RecipeCard from "./RecipeCard";

export default function RecipesCatalogClient({ recipes }: { recipes: Recipe[] }) {
  const [cuisine, setCuisine] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const cuisines = useMemo(() => {
    const set = new Set(recipes.map((r) => r.cuisine));
    return ["All", ...Array.from(set)];
  }, [recipes]);

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const okCuisine = cuisine === "All" || r.cuisine === cuisine;
      const okDiff = difficulty === "All" || r.difficulty === difficulty;
      return okCuisine && okDiff;
    });
  }, [recipes, cuisine, difficulty]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <select
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          aria-label="Filter by cuisine"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm"
        >
          {cuisines.map((c) => (
            <option key={c} value={c}>
              Cuisine: {c}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm"
        >
          {["All", "Easy", "Medium", "Hard"].map((d) => (
            <option key={d} value={d}>
              Difficulty: {d}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}