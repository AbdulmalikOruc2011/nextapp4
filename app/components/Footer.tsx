import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between text-sm text-muted">
        <p className="font-semibold text-primary">RecipeHub · DummyJSON Recipes</p>
        <div className="flex gap-4">
          <Link href="/" className="hover:text-primary">Home</Link>
          <Link href="/recipes" className="hover:text-primary">Recipes</Link>
          <Link href="/search" className="hover:text-primary">Live Search</Link>
          <Link href="/favorites" className="hover:text-primary">Favorites</Link>
        </div>
      </Container>
    </footer>
  );
}