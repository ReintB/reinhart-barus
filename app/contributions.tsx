"use client";

import { useEffect, useRef, useState } from "react";

export type Day = { date: string; count: number; level: number };

const LEVELS = ["bg-zinc-500/15", "bg-(--gh-1)", "bg-(--gh-2)", "bg-(--gh-3)", "bg-(--gh-4)"];
const KEYS: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
const TOOLTIP_HALF = 88;

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-US", { timeZone: "UTC", ...options });
const describe = (d: Day) => (d.count === 0 ? "No contributions" : `${d.count} contribution${d.count === 1 ? "" : "s"}`);

export function Contributions({ days }: { days: Day[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<{ index: number; x: number; y: number } | null>(null);

  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const months = Array.from({ length: weeks }, (_, w) => format(days[Math.max(0, w * 7 - offset)].date, { month: "short" }));
  const day = active && days[active.index];

  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);

  const show = (index: number, reveal = false) => {
    const cell = scroller.current?.querySelector(`[data-index="${index}"]`);
    if (!cell || !wrap.current) return;
    if (reveal) cell.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
    const c = cell.getBoundingClientRect();
    const w = wrap.current.getBoundingClientRect();
    const x = c.left - w.left + c.width / 2;
    setActive({ index, x: Math.min(Math.max(x, TOOLTIP_HALF), w.width - TOOLTIP_HALF), y: c.top - w.top });
  };

  const onPointer = (e: React.PointerEvent) => {
    const index = (e.target as HTMLElement).dataset.index;
    if (index !== undefined) show(Number(index));
    else setActive(null);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setActive(null);
    const step = KEYS[e.key];
    if (!step) return;
    e.preventDefault();
    const next = active ? active.index + step : days.length - 1;
    if (days[next]) show(next, true);
  };

  return (
    <div ref={wrap} className="relative">
      <div
        ref={scroller}
        role="group"
        tabIndex={0}
        aria-label={`GitHub contribution graph, ${total} contributions in the last year. Use the arrow keys to read each day.`}
        onPointerOver={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
        onTouchMove={() => setActive(null)}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
        className="overflow-x-auto p-1 grayscale transition-[filter] duration-500 hover:grayscale-0 focus-visible:grayscale-0"
      >
        <div
          aria-hidden
          className="grid min-w-176 gap-0.75 font-mono text-xs text-zinc-500"
          style={{ gridTemplateColumns: `2rem repeat(${weeks}, minmax(0, 1fr))` }}
        >
          {months.map((m, w) =>
            w < weeks - 2 && m !== months[w - 1] && (w > 0 || m === months[2]) ? (
              <span key={w} className="pb-1 whitespace-nowrap" style={{ gridRow: 1, gridColumn: `${w + 2} / span 3` }}>{m}</span>
            ) : null,
          )}
          {["Mon", "Wed", "Fri"].map((d, i) => (
            <span key={d} className="self-center leading-none" style={{ gridRow: i * 2 + 3, gridColumn: 1 }}>{d}</span>
          ))}
          {days.map((d, i) => (
            <span
              key={d.date}
              data-index={i}
              className={`aspect-square rounded-xs ${LEVELS[d.level]} ${active?.index === i ? "outline-2 outline-zinc-900 dark:outline-zinc-100" : ""}`}
              style={{ gridRow: ((offset + i) % 7) + 2, gridColumn: Math.floor((offset + i) / 7) + 2 }}
            />
          ))}
        </div>
      </div>

      <div
        role="status"
        className={`pointer-events-none absolute z-10 w-44 -translate-x-1/2 -translate-y-full rounded-md border border-(--line) bg-white px-3 py-2 text-center shadow-lg dark:bg-zinc-900 ${day ? "" : "invisible"}`}
        style={{ left: active?.x ?? 0, top: (active?.y ?? 0) - 8 }}
      >
        {day && (
          <>
            <p className="text-sm font-semibold">{describe(day)}</p>
            <p className="mt-0.5 font-mono text-xs text-zinc-500">{format(day.date, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</p>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs text-zinc-500">
        <p>{total} contributions in the last year</p>
        <p aria-hidden className="flex items-center gap-1 grayscale">
          <span className="mr-1">Less</span>
          {LEVELS.map((l) => <span key={l} className={`h-3 w-3 rounded-xs ${l}`} />)}
          <span className="ml-1">More</span>
        </p>
      </div>
    </div>
  );
}
