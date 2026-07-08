import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CowMascot } from "@/components/CowMascot";
import dancingCow from "@/assets/DancingCow.webm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ElasticLine } from "@/components/ElasticLine";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ScrollBasedVelocity } from "@/components/ui/scroll-based-velocity";
import { CursorDrivenParticleTypography } from "@/components/ui/cursor-driven-particle-typography";
import { waLink } from "@/lib/whatsapp";
import heroFarm from "@/assets/farm.jpg";
import byeCow from "@/assets/ByeCow.png";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <CowMascot />
      <main>
        <Hero />
        <VelocityStrip />
        <WhyUs />
        <ProductShowcase />
        <PureSection />
        <HowItWorks />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

function VelocityStrip() {
  return (
    <div className="border-y-2 border-[var(--forest-deep)] bg-[var(--forest-deep)] py-6 text-[var(--cream)] md:py-10">
      <ScrollBasedVelocity
        text=" FARM FRESH • DAILY DELIVERY • ZERO ADDITIVES • A2 DESI GHEE "
        default_velocity={0.5}
        className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl"
      />
    </div>
  );
}

function PureSection() {
  return (
    <section className="border-y border-[var(--cream-deep)] bg-[var(--cream)] py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="mb-6 font-display text-sm uppercase tracking-[0.3em] text-[var(--terracotta)]">
         One word. That's the  
          <b className="pl-1.5 font-extrabold underline decoration-2 underline-offset-4 decoration-[var(--terracotta)]">promise</b>.
        </p>
        <CursorDrivenParticleTypography
          text="PURE."
          particleColor="#2f4a37"
          accentColor="#c67a3e"
          density={4}
          height={360}
        />
        <p className="mx-auto mt-6 max-w-lg text-[var(--muted-foreground)]">
         No shortcuts, no fillers — just milk and ghee made the way they should be.
        </p>
      </div>
    </section>
  );
}


function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:gap-14 md:pt-16">
        <div className="flex flex-col justify-center">
          <span className="stamp mb-6 w-fit">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--forest-deep)]" />
            100% Natural &middot; Farm Fresh
          </span>
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-[var(--forest-deep)] md:text-7xl">
            Pure milk &amp; ghee,
            <span className="block italic text-[var(--terracotta)]">from our farm to yours.</span>
          </h1>
          <div className="mt-5 max-w-xs">
            <ElasticLine />
          </div>
          <p className="mt-6 max-w-lg text-lg text-[var(--muted-foreground)]">
            Gau Amrit delivers fresh cow &amp; buffalo milk and traditional bilona A2 desi ghee &mdash; the way it was meant to taste. No shortcuts, no additives, just honest dairy.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={waLink("Hi Gau Amrit, I'd like to start daily milk delivery.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
            </a>
            <Link to="/products" className="btn-outline">View Products &rarr;</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--muted-foreground)]">
            <div><span className="font-display text-2xl text-[var(--forest-deep)]">15+</span> years of dairy craft</div>
            <div><span className="font-display text-2xl text-[var(--forest-deep)]">A2</span> desi cow ghee</div>
            <div><span className="font-display text-2xl text-[var(--forest-deep)]">Daily</span> doorstep delivery</div>
          </div>
        </div>

        <div className="relative grain">
          <div className="organic-mask relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={heroFarm}
              alt="Desi cows grazing at Gau Amrit farm at golden hour"
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 stamp bg-[var(--cream)] md:-bottom-6 md:-left-6">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--terracotta)]" />
            Bilona · Wood-fired
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointRefs = useRef<Array<HTMLDivElement | null>>([]);
  const points = [
    { t: "100% Natural", d: "No preservatives, no adulterants, no powdered milk. Ever." },
    { t: "Our Own Herd", d: "Indigenous desi cows and buffaloes, raised on open pasture and natural feed." },
    { t: "A2 Bilona Ghee", d: "Slow-churned from cultured curd over a wood fire — the traditional way." },
    { t: "Daily Delivery", d: "Fresh from morning milking to your doorstep before breakfast." },
    { t: "Glass, Not Plastic", d: "Returnable glass bottles to keep milk pure and the planet lighter." },
    { t: "Farm-to-Home Trust", d: "Visit the farm anytime. What you see is what you drink." },
  ];

  useEffect(() => {
    const cards = pointRefs.current.filter(Boolean);
    if (!cards.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (prefersReducedMotion || isMobile) {
      gsap.set(cards, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cards, { autoAlpha: 0, y: 34, filter: "blur(6px)" });

      cards.forEach((card) => {
        gsap.to(card, {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-us" className="border-y border-[var(--cream-deep)] bg-[var(--cream-deep)]/40 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.78fr_1.22fr] md:gap-16">
        <div className="max-w-2xl md:sticky md:top-28 md:h-fit">
          <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-[var(--terracotta)]">Why Gau Amrit</p>
          <h2 className="text-4xl leading-tight text-[var(--forest-deep)] md:text-5xl">
            Six promises in every bottle.
          </h2>
          <p className="mt-5 text-[var(--muted-foreground)]">
            Scroll through the care that goes into every morning delivery.
          </p>
          <video
  src={dancingCow}
  autoPlay
  muted
  loop
  playsInline
  onLoadedData={() => ScrollTrigger.refresh()}
  className="mt-8 w-full rounded-sm object-cover"
/>
         
        </div>
        <div className="space-y-6 md:space-y-8">
          {points.map((p, i) => (
            <div
              key={p.t}
              ref={(node) => {
                pointRefs.current[i] = node;
              }}
              className="grid gap-4 border-t border-[var(--forest-deep)]/20 pt-6 md:grid-cols-[4.5rem_1fr] md:gap-7 md:pt-8"
            >
              <div className="font-display text-3xl italic text-[var(--terracotta)] md:text-5xl">0{i + 1}</div>
              <div>
                <h3 className="mb-2 text-2xl text-[var(--forest-deep)] md:text-3xl">{p.t}</h3>
                <p className="max-w-xl text-[var(--muted-foreground)]">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Enquire on WhatsApp", d: "Send us a quick message. Tell us what you'd like — milk, ghee, or both." },
    { n: "02", t: "Confirm quantity", d: "We'll help you pick daily quantities, delivery timing and your address." },
    { n: "03", t: "Fresh delivery, daily", d: "Milk arrives every morning. Ghee arrives freshly-churned, whenever you need it." },
  ];
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-[var(--terracotta)]">How it works</p>
          <h2 className="text-4xl leading-tight text-[var(--forest-deep)] md:text-5xl">
            Three simple steps. One good habit.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="relative rounded-sm border-2 border-[var(--forest-deep)]/15 bg-[var(--card)] p-7">
              <div className="font-display text-6xl italic text-[var(--mustard)]">{s.n}</div>
              <h3 className="mt-2 text-2xl text-[var(--forest-deep)]">{s.t}</h3>
              <p className="mt-2 text-[var(--muted-foreground)]">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href={waLink("Hi Gau Amrit, I'd like to start daily delivery. Please guide me.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <WhatsAppIcon className="h-4 w-4" /> Start with a WhatsApp message
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-[var(--cream-deep)] bg-[var(--forest-deep)] pt-20 text-[var(--cream)] md:pt-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-40 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-[var(--mustard)]">
            Get in touch
          </p>

          <h2 className="font-display text-4xl leading-tight text-[var(--cream)] md:text-5xl">
            Ready for real dairy?
          </h2>

          <p className="mt-4 max-w-md text-[var(--cream)]/80">
            We currently deliver across the city and neighbouring
            localities every morning. A quick WhatsApp is the fastest
            way to reach us.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href={waLink("Hi Gau Amrit, I'd like to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-sm border border-[var(--cream)]/25 bg-[var(--cream)]/5 px-5 py-4 transition-colors hover:bg-[var(--cream)]/10"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-[var(--mustard)]">
                WhatsApp
              </div>
              <div className="mt-1 font-display text-2xl">
                +91 99999 99999
              </div>
            </div>

            <WhatsAppIcon className="h-6 w-6 text-[var(--mustard)]" />
          </a>

          <div className="rounded-sm border border-[var(--cream)]/25 px-5 py-4">
            <div className="text-xs uppercase tracking-[0.25em] text-[var(--mustard)]">
              Service area
            </div>

            <div className="mt-1">
              Daily doorstep delivery across the city & nearby areas.
            </div>
          </div>

          <div className="rounded-sm border border-[var(--cream)]/25 px-5 py-4">
            <div className="text-xs uppercase tracking-[0.25em] text-[var(--mustard)]">
              Farm visits
            </div>

            <div className="mt-1">
              You're welcome. Message us to schedule a tour.
            </div>
          </div>
        </div>
      </div>

      {/* Bye Cow */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <img
          src={byeCow}
          alt="Bye, visit us again"
          className="h-28 w-auto object-contain"
        />
      </div>
    </section>
  );
}
