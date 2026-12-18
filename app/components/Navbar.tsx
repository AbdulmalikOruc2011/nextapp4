"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import Container from "./Container";
import { useFavorites } from "./FavoritesProvider";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/search", label: "Live Search" },
  { href: "/favorites", label: "Favorites" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-primary">
          RecipeHub
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
                {item.href === "/favorites" && favorites.length > 0 ? (
                  <span className="ml-1.5 rounded-full bg-secondary px-1.5 py-0.5 text-[11px] font-bold text-white">
                    {favorites.length}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {theme === "light" ? "Dark" : "Light"}
          </Button>
          <Link href="/search">
            <Button variant="primary" size="sm">
              Search
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}