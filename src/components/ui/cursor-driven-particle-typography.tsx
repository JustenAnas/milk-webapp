import { useEffect, useRef } from "react";

interface Props {
  text: string;
  particleColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  density?: number;
  fontFamily?: string;
  className?: string;
  height?: number;
}

export function CursorDrivenParticleTypography({
  text,
  particleColor = "#2f4a37",
  accentColor = "#d4a24a",
  backgroundColor = "transparent",
  density = 3,
  fontFamily = "Fraunces, Georgia, serif",
  className,
  height = 420,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = wrap.clientWidth;
    let h = height;

    const mouse = { x: -9999, y: -9999, active: false };

    type P = {
      x: number;
      y: number;
      ox: number;
      oy: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
    };
    let particles: P[] = [];

    function buildParticles() {
      if (!ctx || !canvas) return;
      canvas.width = width * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw text onto offscreen buffer to sample pixels
      const off = document.createElement("canvas");
      off.width = width;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.clearRect(0, 0, width, h);
      const fontSize = Math.min(width * 0.42, h * 1.2);
      octx.fillStyle = "#000";
      octx.font = `900 ${fontSize}px ${fontFamily}`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(text, width / 2, h / 2);

      const data = octx.getImageData(0, 0, width, h).data;
      const step = Math.max(2, Math.round(6 - density));
      particles = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4 + 3;
          if (data[idx] > 128) {
            particles.push({
              x: x + (Math.random() - 0.5) * 1.5,
              y: y + (Math.random() - 0.5) * 1.5,
              ox: x,
              oy: y,
              vx: 0,
              vy: 0,
              color: Math.random() < 0.08 ? accentColor : particleColor,
              size: Math.random() * 1.2 + 0.6,
            });
          }
        }
      }
    }

    let raf = 0;
    function tick() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, h);
      const repel = 90;
      const repelSq = repel * repel;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (mouse.active && d2 < repelSq) {
          const d = Math.sqrt(d2) || 1;
          const force = (1 - d / repel) * 3.2;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
        // spring back to origin
        p.vx += (p.ox - p.x) * 0.045;
        p.vy += (p.oy - p.y) * 0.045;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      raf = requestAnimationFrame(tick);
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    }

    function onResize() {
      width = wrap!.clientWidth;
      h = height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      buildParticles();
    }

    buildParticles();
    tick();
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [text, particleColor, accentColor, density, fontFamily, height]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ width: "100%", height, backgroundColor }}
    >
      <canvas ref={canvasRef} style={{ display: "block", touchAction: "none" }} />
    </div>
  );
}

export default CursorDrivenParticleTypography;
