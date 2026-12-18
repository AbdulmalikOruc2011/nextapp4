import Container from "../components/Container";
import RecipesCatalogClient from "../components/RecipesCatalogClient";
import { getRecipes } from "../services/recipesApi";

export default async function RecipesPage() {
  const data = await getRecipes(50, 0);

  return (
    <Container className="py-10 space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold">Recipes</h1>
        <p className="text-sm text-muted">
          Loaded on the server from DummyJSON ({data.recipes.length} items)
        </p>
      </div>
      <RecipesCatalogClient recipes={data.recipes} />
    </Container>
  );
}