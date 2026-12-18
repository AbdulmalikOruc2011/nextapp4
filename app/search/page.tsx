import { Suspense } from "react";
import Container from "../components/Container";
import LiveSearchClient from "../components/LiveSearchClient";

export default function SearchPage() {
  return (
    <Container className="py-10 space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold">Live Search</h1>
        <p className="text-sm text-muted">
          SWR-powered search with 500ms debounce, pagination, and manual refresh
        </p>
      </div>
      <Suspense fallback={<div className="h-64 rounded-2xl bg-slate-200/70 animate-pulse" />}>
        <LiveSearchClient />
      </Suspense>
    </Container>
  );
}