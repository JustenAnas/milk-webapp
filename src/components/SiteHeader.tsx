import { Link, useRouterState } from "@tanstack/react-router";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";

const sections = [
  { id: "why-us", label: "Why Us" },
  { id: "how-it-works", label: "How It Works" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    if (!onHome) return; // Let Link navigate to /#id via anchor fallback
    e.preventDefault();
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--cream-deep)] bg-[var(--cream)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold tracking-tight text-[var(--forest-deep)]">
            Gau Amrit
          </span>
          <span className="hidden text-xs uppercase tracking-[0.25em] text-[var(--terracotta)] sm:inline">
            Farm Dairy
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={onHome ? `#${s.id}` : `/#${s.id}`}
              onClick={scrollTo(s.id)}
              className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--forest-deep)]"
            >
              {s.label}
            </a>
          ))}
          <Link
            to="/products"
            className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--forest-deep)]"
            activeProps={{ className: "text-sm font-semibold text-[var(--forest-deep)]" }}
          >
            Products
          </Link>
        </nav>

        <a
          href={waLink("Hi Gau Amrit, I'd like to enquire about your dairy products.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-sm"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Enquire on WhatsApp</span>
          <span className="sm:hidden">Enquire</span>
        </a>
      </div>
    </header>
  );
}
