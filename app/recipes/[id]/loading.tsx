import Container from "../../components/Container";

export default function RecipeDetailLoading() {
  return (
    <Container className="py-10">
      <div className="h-96 rounded-3xl bg-slate-200/70 dark:bg-slate-900 animate-pulse" />
    </Container>
  );
}