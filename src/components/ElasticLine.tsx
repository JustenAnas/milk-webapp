import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

export function ElasticLine({ className }: { className?: string }) {
  const handleRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = handleRef.current;
    const path = pathRef.current;
    const wrap = wrapRef.current;
    if (!handle || !path || !wrap) return;

    const update = (dx: number, dy: number) => {
      const rect = wrap.getBoundingClientRect();
      const w = rect.width;
      const cx = w / 2 + dx;
      const cy = 0 + dy;
      path.setAttribute("d", `M 0 0 Q ${cx} ${cy} ${w} 0`);
    };

    update(0, 0);

    const ro = new ResizeObserver(() => update(0, 0));
    ro.observe(wrap);

    const draggable = Draggable.create(handle, {
      type: "x,y",
      onDrag() {
        update(this.x, this.y);
      },
      onRelease() {
        gsap.to(handle, {
          x: 0,
          y: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.28)",
          onUpdate: () => {
            update(gsap.getProperty(handle, "x") as number, gsap.getProperty(handle, "y") as number);
          },
        });
      },
    });

    return () => {
      draggable.forEach((d) => d.kill());
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative h-6 w-full select-none ${className ?? ""}`}>
      <svg className="absolute inset-0 h-6 w-full overflow-visible" preserveAspectRatio="none">
        <path
          ref={pathRef}
          d="M 0 0 Q 0 0 0 0"
          stroke="var(--terracotta)"
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div
        ref={handleRef}
        className="absolute left-1/2 top-0 -ml-3 h-6 w-6 cursor-grab touch-none rounded-full border-2 border-[var(--forest-deep)] bg-[var(--mustard)] shadow-sm active:cursor-grabbing"
        title="Give me a pluck"
        aria-label="Draggable decorative element"
      />
    </div>
  );
}
