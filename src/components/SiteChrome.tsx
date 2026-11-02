import { Link } from "@tanstack/react-router";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-display text-2xl tracking-[0.25em]">NOIR<span className="text-primary"> ATELIER</span></Link>
        <nav className="flex gap-8 text-xs uppercase tracking-[0.3em]">
          <Link to="/summer" activeProps={{ className: "text-primary" }} className="hover:text-primary">Summer</Link>
          <Link to="/winter" activeProps={{ className: "text-primary" }} className="hover:text-primary">Winter</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-12 text-xs uppercase tracking-[0.3em] text-muted-foreground md:flex-row">
      <span className="font-display text-lg normal-case tracking-[0.25em] text-foreground">NOIR ATELIER</span>
      <span>Crafted in Pakistan · © 2026</span>
    </footer>
  );
}
