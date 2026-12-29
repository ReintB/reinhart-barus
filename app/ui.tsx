"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUp, Menu, Moon, Search, Sun, X } from "lucide-react";

export type CommandItem = { label: string; group: string; href: string };

const THEME = "theme:toggle";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="rounded-md p-1.5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
    >
      <Sun className="h-4 w-4 dark:hidden" />
      <Moon className="hidden h-4 w-4 dark:block" />
    </button>
  );
}

export function MobileNav({ items }: { items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const Icon = open ? X : Menu;
  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}
        className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
      >
        <Icon className="h-5 w-5" />
      </button>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-(--line) bg-white dark:bg-zinc-950"
      >
        {items.map((i) => (
          <a key={i.href} href={i.href} onClick={() => setOpen(false)} className="block border-b border-(--line) px-5 py-3.5 last:border-b-0 hover:bg-zinc-500/10 sm:px-6">
            {i.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed right-5 bottom-5 z-30 rounded-lg border border-(--line) bg-white/80 p-2.5 text-zinc-600 backdrop-blur transition-all hover:text-zinc-900 dark:bg-zinc-950/80 dark:text-zinc-400 dark:hover:text-zinc-100 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

export function CommandMenu({ items }: { items: CommandItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { resolvedTheme, setTheme } = useTheme();

  const all = [...items, { label: "Toggle theme", group: "Actions", href: THEME }];
  const results = all.filter((i) => `${i.group} ${i.label}`.toLowerCase().includes(query.toLowerCase()));

  const open = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = (item: CommandItem | undefined) => {
    if (!item) return;
    dialog.current?.close();
    if (item.href === THEME) setTheme(resolvedTheme === "dark" ? "light" : "dark");
    else if (item.href.startsWith("http")) window.open(item.href, "_blank", "noopener,noreferrer");
    else window.location.href = item.href;
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
    else if (e.key === "Enter") run(results[active]);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="flex items-center gap-2 rounded-lg border border-(--line) px-2 py-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
      >
        <Search className="h-4 w-4" />
        <span className="sr-only">Search</span>
        <kbd className="rounded bg-zinc-100 px-1.5 font-mono text-xs max-lg:hidden dark:bg-zinc-800">Ctrl</kbd>
        <kbd className="rounded bg-zinc-100 px-1.5 font-mono text-xs max-lg:hidden dark:bg-zinc-800">K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Search"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto mt-[15vh] w-[min(36rem,calc(100%-2rem))] rounded-xl border border-(--line) bg-white p-0 text-zinc-900 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:bg-zinc-950 dark:text-zinc-100"
      >
        <div className="flex items-center gap-2 border-b border-(--line) px-4">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Type a command or search..."
            aria-label="Search"
            className="w-full bg-transparent py-3 outline-none placeholder:text-zinc-500"
          />
        </div>
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {results.length === 0 && <li className="p-4 text-center text-sm text-zinc-500">No results found.</li>}
          {results.map((item, i) => (
            <li key={item.group + item.label} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => run(item)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${
                  i === active ? "bg-zinc-100 dark:bg-zinc-800" : ""
                }`}
              >
                {item.label}
                <span className="font-mono text-xs text-zinc-500">{item.group}</span>
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
