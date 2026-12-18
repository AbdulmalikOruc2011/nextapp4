import Container from "../components/Container";

export default function RecipesLoading() {
  return (
    <Container className="py-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-80 rounded-2xl bg-slate-200/70 dark:bg-slate-900 animate-pulse"
        />
      ))}
    </Container>
  );
}