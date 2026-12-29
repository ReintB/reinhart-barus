"use client";

import { useEffect, useRef } from "react";

const SIZE = 24;
const GAP = 4;
const X_LABELS = Array.from({ length: 41 }, (_, i) => i * 100);
const Y_LABELS = Array.from({ length: 100 }, (_, i) => (i + 1) * 100);

export function Ruler() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const part = (name: string) => el.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const [bandX, bandY, lineX, lineY, box, size, readout] =
      ["band-x", "band-y", "line-x", "line-y", "box", "size", "readout"].map(part);
    const wide = window.matchMedia("(min-width: 80rem)");
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const show = pointer !== null && wide.matches;
      el.dataset.active = String(show);
      if (!pointer || !show) return;

      const { x, y } = pointer;
      const target = document.elementFromPoint(x, y)?.closest("a, button, [data-measure]");
      const rect = target?.getBoundingClientRect();
      const area = rect ?? new DOMRect(x - SIZE / 2, y - SIZE / 2, SIZE, SIZE);

      bandX.style.transform = `translateX(${area.left}px)`;
      bandX.style.width = `${area.width}px`;
      bandY.style.transform = `translateY(${area.top}px)`;
      bandY.style.height = `${area.height}px`;
      lineX.style.transform = `translateX(${x}px)`;
      lineY.style.transform = `translateY(${y}px)`;

      const origin = (document.documentElement.clientWidth - 1024) / 2;
      readout.textContent = `x ${Math.round(x - origin)} · y ${Math.round(y + window.scrollY - SIZE)}`;

      box.hidden = !rect;
      if (rect) {
        box.style.transform = `translate(${rect.left - GAP}px, ${rect.top - GAP}px)`;
        box.style.width = `${rect.width + GAP * 2}px`;
        box.style.height = `${rect.height + GAP * 2}px`;
        size.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
        box.dataset.flip = String(rect.bottom + SIZE > window.innerHeight);
      }
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      pointer = e.pointerType === "touch" ? null : { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const strip = "bg-white dark:bg-zinc-950";
  const label = "absolute font-mono text-[10px] leading-none text-zinc-500";

  return (
    <div ref={root} aria-hidden data-active="false" className="group pointer-events-none hidden select-none xl:block print:hidden">
      <div className={`absolute inset-y-0 left-0 z-30 w-6 overflow-hidden border-r border-(--line) ${strip}`}>
        <div className="ruler-y absolute inset-x-0 top-6 bottom-0">
          {Y_LABELS.map((n) => (
            <span key={n} className={`${label} left-0.5 -translate-y-1/2 rotate-180 [writing-mode:vertical-rl]`} style={{ top: n }}>{n}</span>
          ))}
        </div>
      </div>

      <div className={`fixed inset-x-0 top-0 z-40 h-6 overflow-hidden border-b border-(--line) ${strip}`}>
        <div className="ruler-x absolute inset-y-0 left-[calc(50%-2512px)] w-[5024px]">
          {X_LABELS.map((n) => (
            <span key={n} className={`${label} top-1 -translate-x-1/2`} style={{ left: n }}>{n - 2000}</span>
          ))}
        </div>
        <div data-part="band-x" className="absolute inset-y-0 left-0 border-b-2 border-(--measure) bg-(--measure)/20 opacity-0 group-data-[active=true]:opacity-100" />
        <div data-part="line-x" className="absolute inset-y-0 left-0 w-px bg-(--measure) opacity-0 group-data-[active=true]:opacity-100" />
      </div>

      <div className="fixed inset-y-0 left-0 z-30 w-6 overflow-hidden">
        <div data-part="band-y" className="absolute inset-x-0 top-0 border-r-2 border-(--measure) bg-(--measure)/20 opacity-0 group-data-[active=true]:opacity-100" />
        <div data-part="line-y" className="absolute inset-x-0 top-0 h-px bg-(--measure) opacity-0 group-data-[active=true]:opacity-100" />
      </div>
      <div className={`fixed top-0 left-0 z-40 h-6 w-6 border-r border-b border-(--line) ${strip}`} />

      <div className="fixed inset-0 z-30 overflow-hidden opacity-0 group-data-[active=true]:opacity-100">
        <div data-part="box" hidden className="group/box absolute top-0 left-0 border border-dashed border-(--measure)">
          <span data-part="size" className="absolute top-full -left-px mt-1 bg-(--measure) px-1 py-0.5 font-mono text-[10px] leading-none whitespace-nowrap text-white group-data-[flip=true]/box:top-auto group-data-[flip=true]/box:bottom-full group-data-[flip=true]/box:mt-0 group-data-[flip=true]/box:mb-1" />
        </div>
      </div>
      <p data-part="readout" className="fixed bottom-3 left-9 z-30 font-mono text-xs text-zinc-500 opacity-0 group-data-[active=true]:opacity-100" />
    </div>
  );
}
