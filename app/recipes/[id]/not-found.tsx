import Link from "next/link";
import Button from "../../components/Button";
import Container from "../../components/Container";

export default function RecipeNotFound() {
  return (
    <Container className="py-20 text-center space-y-4">
      <h1 className="text-3xl font-extrabold">Recipe not found</h1>
      <p className="text-sm text-muted">The requested recipe ID does not exist.</p>
      <Link href="/recipes">
        <Button variant="primary">Back to Recipes</Button>
      </Link>
    </Container>
  );
}