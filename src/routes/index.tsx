import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import s1 from "@/assets/s1.jpg";
import w1 from "@/assets/w1.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOIR ATELIER — Premium Men's Shirts & T-Shirts" },
      { name: "description", content: "An exclusive collection of premium men's shirts and T-shirts. Summer & Winter collections from PKR 2,000 to 8,000." },
      { property: "og:title", content: "NOIR ATELIER — Premium Menswear" },
      { property: "og:description", content: "Exclusive men's shirts and T-shirts. Summer & Winter 2026." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = ["s1", "w1", "s3", "w3"].map((id) => products.find((p) => p.id === id)!);
  return (
    <main>
      <section className="relative h-screen min-h-[640px] overflow-hidden">
        <img src={hero} alt="Model in a black linen shirt" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover object-right animate-[slowzoom_20s_ease-out_forwards]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24">
          <p className="text-xs uppercase tracking-[0.5em] text-primary">The 2026 Edit</p>
          <h1 className="mt-6 max-w-2xl font-display text-6xl leading-[0.95] md:text-8xl">
            Dressed in <em className="text-primary">quiet</em> confidence.
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground">An exclusive collection of shirts and T-shirts, tailored for the modern gentleman.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/summer" className="bg-primary px-8 py-4 text-xs uppercase tracking-[0.3em] text-primary-foreground transition hover:opacity-90">Shop Summer</Link>
            <Link to="/winter" className="border border-foreground/40 px-8 py-4 text-xs uppercase tracking-[0.3em] transition hover:border-primary hover:text-primary">Shop Winter</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-28 md:grid-cols-2">
        {[
          { to: "/summer" as const, img: s1, t: "Summer", d: "Linen · Cotton · Resort" },
          { to: "/winter" as const, img: w1, t: "Winter", d: "Wool · Corduroy · Merino" },
        ].map((c) => (
          <Link key={c.t} to={c.to} className="group relative block overflow-hidden">
            <img src={c.img} alt={`${c.t} collection`} loading="lazy" width={768} height={1024} className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-xs uppercase tracking-[0.3em] text-primary">{c.d}</p>
              <h2 className="mt-2 font-display text-5xl">{c.t} Collection</h2>
              <span className="mt-4 inline-block text-xs uppercase tracking-[0.3em] underline-offset-8 group-hover:underline">Explore →</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-5xl">Signature Pieces</h2>
          <p className="hidden text-xs uppercase tracking-[0.3em] text-muted-foreground md:block">PKR 2,000 — 8,000</p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 text-center md:grid-cols-3">
          {[["Premium Fabrics", "Sourced linens, merino & Supima cotton"], ["Nationwide Delivery", "Free shipping across Pakistan over PKR 5,000"], ["Easy Exchange", "14-day hassle-free exchanges"]].map(([a, b]) => (
            <div key={a}>
              <h3 className="font-display text-2xl text-primary">{a}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
