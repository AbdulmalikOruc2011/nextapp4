import Container from "../components/Container";
import FavoritesClient from "../components/FavoritesClient";

export default function FavoritesPage() {
  return (
    <Container className="py-10 space-y-6">
      <h1 className="text-3xl font-extrabold">Favorites</h1>
      <FavoritesClient />
    </Container>
  );
}