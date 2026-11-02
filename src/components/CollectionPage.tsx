import { useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function CollectionPage({ season, title, intro }: { season: "summer" | "winter"; title: string; intro: string }) {
  const [filter, setFilter] = useState<"All" | "Shirt" | "T-Shirt">("All");
  const items = products.filter((p) => p.season === season && (filter === "All" || p.type === filter));
  return (
    <main className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <p className="text-xs uppercase tracking-[0.4em] text-primary">Collection · 2026</p>
      <h1 className="mt-4 font-display text-6xl md:text-8xl">{title}</h1>
      <p className="mt-6 max-w-xl text-muted-foreground">{intro}</p>
      <div className="mt-12 flex gap-6 border-b border-border pb-4 text-xs uppercase tracking-[0.3em]">
        {(["All", "Shirt", "T-Shirt"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "text-primary" : "text-muted-foreground hover:text-foreground"}
          >
            {f === "All" ? "All" : f + "s"}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </main>
  );
}
