import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";
import { products } from "@/data/products";

const CATEGORY: Record<string, string> = {
  "cow-milk": "COW MILK",
  "buffalo-milk": "BUFFALO MILK",
  "a2-ghee": "A2 GHEE",
};

export function ProductShowcase() {
  return (
    <section id="showcase" className="bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-[var(--terracotta)]">
            The Line-up
          </p>
          <h2 className="font-display text-4xl leading-tight text-[var(--forest-deep)] md:text-5xl">
            Three things. Done properly.
            <span className="mt-1 block pl-5 text-base font-normal text-[var(--muted-foreground)] md:text-lg"> — And more on the way</span>
          </h2>
        </div>
        <div className="grid gap-12 md:grid-cols-3 md:gap-6">
          {products.map((p) => {
            const msg = `Hi Gau Amrit, I'd like to order ${p.name} (${p.unit}).`;
            return (
              <div key={p.id} className="flex flex-col items-center text-center">
                <div className="flex aspect-square w-full items-center justify-center">
                  <img
                    src={p.image}
                    alt={p.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <p className="mt-4 font-display text-xs uppercase tracking-[0.35em] text-[var(--forest-deep)]/70">
                  {CATEGORY[p.id] ?? p.name}
                </p>
                <h3 className="mt-2 font-display text-2xl text-[var(--forest-deep)]">{p.name}</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  <span className="font-display text-lg text-[var(--forest-deep)]">{p.price}</span>
                  <span className="ml-1">{p.unit}</span>
                </p>
                <a
                  href={waLink(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
