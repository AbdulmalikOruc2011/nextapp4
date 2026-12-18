import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "../../components/Badge";
import Container from "../../components/Container";
import { getRecipeById } from "../../services/recipesApi";

interface DetailProps {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({ params }: DetailProps) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return (
    <Container className="py-10 space-y-8 max-w-5xl">
      <Link href="/recipes" className="text-sm font-semibold text-primary hover:underline">
        Back to Recipes
      </Link>

      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="relative h-72 w-full sm:h-96">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge tone="orange">{recipe.cuisine}</Badge>
            <Badge tone="teal">{recipe.difficulty}</Badge>
          </div>
          <h1 className="text-3xl font-extrabold">{recipe.name}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-muted">
            <span>Prep: {recipe.prepTimeMinutes} min</span>
            <span>Cook: {recipe.cookTimeMinutes} min</span>
            <span>Servings: {recipe.servings}</span>
            <span>{recipe.caloriesPerServing} kcal</span>
            <span>
              ★ {recipe.rating.toFixed(1)} ({recipe.reviewCount} reviews)
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="text-xl font-bold">Ingredients</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="text-xl font-bold">Cooking Instructions</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm">
            {recipe.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </Container>
  );
}