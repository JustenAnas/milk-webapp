import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";
import { products, type Product } from "@/data/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Gau Amrit Farm Dairy" },
      {
        name: "description",
        content:
          "Fresh cow milk, buffalo milk and traditional A2 bilona desi ghee from Gau Amrit. Order on WhatsApp.",
      },
      { property: "og:title", content: "Products — Gau Amrit Farm Dairy" },
      {
        property: "og:description",
        content:
          "Fresh cow milk, buffalo milk and A2 bilona desi ghee. Farm-to-doorstep, daily.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="min-h-screen bg-[var(--cream)]">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--cream-deep)]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-[var(--terracotta)]">Our Products</p>
            <h1 className="font-display text-5xl leading-tight text-[var(--forest-deep)] md:text-6xl">
              Milk &amp; ghee, the honest way.
              <span className="mt-1 block pl-5 text-base font-normal text-[var(--muted-foreground)] md:text-lg">  — And working on more products</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[var(--muted-foreground)]">
              Choose what you'd like. Tap the WhatsApp button on any product and we'll take it from there.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const msg = `Hi Gau Amrit, I'd like to order ${product.name} (${product.unit}). Please share details.`;
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-[var(--cream-deep)]/50" style={{ borderRadius: "6px" }}>
        <div className="aspect-[4/5]">
          <img
            src={product.image}
            alt={product.name}
            width={900}
            height={900}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="absolute left-4 top-4 stamp bg-[var(--cream)]/90">
          {product.id === "a2-ghee" ? "Bilona" : "Farm Fresh"}
        </div>
      </div>
      <div className="mt-5">
        <p className="font-display text-xs uppercase tracking-[0.25em] text-[var(--terracotta)]">{product.tagline}</p>
        <h2 className="mt-1 font-display text-2xl text-[var(--forest-deep)]">{product.name}</h2>
        <p className="mt-2 text-[var(--muted-foreground)]">{product.description}</p>
        <div className="mt-4 flex items-baseline justify-between border-t border-[var(--forest-deep)]/15 pt-4">
          <div>
            <span className="font-display text-2xl text-[var(--forest-deep)]">{product.price}</span>
            <span className="ml-1 text-sm text-[var(--muted-foreground)]">{product.unit}</span>
          </div>
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" /> Order
          </a>
        </div>
      </div>
    </article>
  );
}
