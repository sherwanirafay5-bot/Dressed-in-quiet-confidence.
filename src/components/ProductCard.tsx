import { formatPKR, type Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group">
      <div className="relative overflow-hidden bg-card">
        <img
          src={p.image}
          alt={`Model wearing the ${p.name}`}
          width={768}
          height={1024}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 bg-background/80 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary backdrop-blur">
          {p.type}
        </span>
        <button className="absolute inset-x-4 bottom-4 translate-y-4 bg-primary py-3 text-xs uppercase tracking-[0.3em] text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          Add to bag
        </button>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl leading-tight">{p.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.fabric}</p>
        </div>
        <p className="whitespace-nowrap text-sm text-primary">{formatPKR(p.price)}</p>
      </div>
    </article>
  );
}
