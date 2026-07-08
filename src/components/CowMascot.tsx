import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cowSrc from "@/assets/cow-mascot-real.png";

gsap.registerPlugin(ScrollTrigger);

export function CowMascot() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cowRef = useRef<HTMLImageElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cow = cowRef.current;
    const bubble = bubbleRef.current;
    const whyUs = document.getElementById("why-us");
    const howItWorks = document.getElementById("how-it-works");
    const contact = document.getElementById("contact");
    if (!wrap || !cow || !bubble || !whyUs || !howItWorks || !contact) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.set(wrap, { autoAlpha: 1 });
      gsap.set(cow, { x: prefersReducedMotion ? 0 : -180, y: 0, autoAlpha: prefersReducedMotion ? 1 : 0, rotation: prefersReducedMotion ? 0 : -8 });
      gsap.set(bubble, { scale: 0, autoAlpha: 0, rotation: -8, y: 0, transformOrigin: "bottom left" });

      if (prefersReducedMotion) return;

      gsap.to(cow, {
        x: 0,
        autoAlpha: 1,
        rotation: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: whyUs,
          start: "top 84%",
          toggleActions: "play none none reverse",
        },
      });

      const moo = gsap.to(bubble, {
        scale: 1,
        autoAlpha: 1,
        rotation: 0,
        ease: "back.out(1.9)",
        duration: 0.55,
        scrollTrigger: {
          trigger: howItWorks,
          start: "top 70%",
          endTrigger: contact,
          end: "top 92%",
          toggleActions: "play none reverse reverse",
        },
      });

     const hideMascot = () => {
        moo.pause(0);
        gsap.to(bubble, { y: 48, scale: 0.82, autoAlpha: 0, duration: 0.3, ease: "power2.in", overwrite: true });
        gsap.to(cow, {
          x: -190,
          y: 70,
          rotation: -18,
          autoAlpha: 0,
          duration: 0.65,
          ease: "power2.inOut",
          overwrite: true,
          onComplete: () => wrap.classList.add("mascot-hidden"),
        });
      };

      const showMascot = () => {
        wrap.classList.remove("mascot-hidden");
        gsap.to(wrap, { autoAlpha: 1, duration: 0.25, ease: "power2.out", overwrite: true });
        gsap.set(bubble, { y: 0, autoAlpha: 0, scale: 0, rotation: -8, overwrite: true });
        gsap.to(cow, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: 0.65, ease: "power3.out", overwrite: true });
      };

      ScrollTrigger.create({
        trigger: contact,
        start: "top 88%",
        onEnter: hideMascot,
        onLeaveBack: showMascot,
      });

      window.setTimeout(() => ScrollTrigger.refresh(), 300);
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 z-30 w-24 sm:w-36 md:w-44"
    >
      <div className="relative">
        <div
          ref={bubbleRef}
          className="absolute -top-9 left-14 rounded-2xl border-[3px] border-[var(--forest-deep)] bg-[var(--cream)] px-3 py-1 text-lg font-black uppercase tracking-wide text-[var(--forest-deep)] shadow-[3px_3px_0_var(--forest-deep)] sm:-top-12 sm:left-24 sm:text-2xl"
          style={{ fontFamily: "Bangers, Impact, sans-serif" }}
        >
          MOO!
          <span className="absolute -bottom-2 left-4 h-3 w-3 rotate-45 border-b-[3px] border-l-[3px] border-[var(--forest-deep)] bg-[var(--cream)]" />
        </div>
        <img
          ref={cowRef}
          src={cowSrc}
          alt=""
          width={400}
          height={400}
          className="h-auto w-full drop-shadow-xl will-change-transform"
        />
      </div>
    </div>
  );
}
