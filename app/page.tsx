import Link from "next/link";
import Badge from "./components/Badge";
import Button from "./components/Button";
import Container from "./components/Container";
import RecipeCard from "./components/RecipeCard";
import {
  getPopularRecipes,
  getRecipes,
  getRecipeTags,
} from "./services/recipesApi";

export default async function HomePage() {
  const [featuredRes, popularRes, tags] = await Promise.all([
    getRecipes(6, 0),
    getPopularRecipes(6),
    getRecipeTags(),
  ]);

  return (
    <div className="space-y-16 py-10">
      <Container>
        <section className="rounded-3xl bg-dark px-6 py-14 text-white sm:px-12">
          <div className="max-w-2xl space-y-5">
            <Badge tone="orange">Live REST API</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Cook bold dishes with verified recipes
            </h1>
            <p className="text-slate-300">
              Browse server-rendered collections, filter by cuisine, and run debounced live searches.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/recipes">
                <Button variant="primary" size="lg">Browse Recipes</Button>
              </Link>
              <Link href="/search">
                <Button variant="secondary" size="lg">Live Search</Button>
              </Link>
            </div>
          </div>
        </section>
      </Container>

      <Container className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured Recipes</h2>
          <Link href="/recipes" className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredRes.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </Container>

      <Container className="space-y-6">
        <h2 className="text-2xl font-bold">Popular Recipes</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularRes.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </Container>

      <Container className="space-y-4">
        <h2 className="text-2xl font-bold">Recipe Tags</h2>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 18).map((tag) => (
            <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`}>
              <Badge tone="slate">{tag}</Badge>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}