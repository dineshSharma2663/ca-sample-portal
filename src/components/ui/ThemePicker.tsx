"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { THEME_STORAGE_KEY, themeNames, themes, type ThemeName } from "@/config/themes";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const EVENT = "themechange";

function readTheme(): ThemeName {
  const t = document.documentElement.dataset.theme as ThemeName | undefined;
  return t && t in themes ? t : site.theme;
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

function applyTheme(name: ThemeName) {
  document.documentElement.dataset.theme = name;
  try {
    if (name === site.theme) localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, name);
  } catch {
    // Private mode: the choice simply won't persist.
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themes[name].colors.ink);
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Demo-only colour picker. Lets you show a firm every palette live, in the meeting.
 * Turn it off with features.themeSwitcher in src/config/site.ts.
 */
export function ThemePicker() {
  const current = useSyncExternalStore(subscribe, readTheme, () => site.theme);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-40 lg:bottom-6 lg:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-label="Colour theme"
            className="absolute bottom-14 right-0 w-[min(22rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-[6px] border border-ink/10 bg-ivory text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="border-b border-ink/10 px-5 py-4">
              <p className="font-display text-[1.4rem] leading-none">Colour theme</p>
              <p className="mt-1.5 text-[0.82rem] text-slate">Preview each palette across the whole site.</p>
            </div>
            <div role="radiogroup" aria-label="Themes" className="max-h-[60svh] overflow-y-auto p-2">
              {themeNames.map((name) => {
                const t = themes[name];
                const selected = current === name;
                return (
                  <button
                    key={name}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => applyTheme(name)}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-[4px] px-3 py-3 text-left transition-colors",
                      selected ? "bg-stone" : "hover:bg-stone/60",
                    )}
                  >
                    <span aria-hidden="true" className="flex shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
                      <span className="h-8 w-4" style={{ background: t.colors.ink }} />
                      <span className="h-8 w-4" style={{ background: t.colors.champagne }} />
                      <span className="h-8 w-4" style={{ background: t.colors.ivory }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95rem] font-medium">
                        {t.label}
                        {name === site.theme ? <span className="font-normal text-slate"> (default)</span> : null}
                      </span>
                      <span className="block text-[0.8rem] leading-snug text-slate">{t.description}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn("h-4 w-4 shrink-0 rounded-full border transition-colors", selected ? "border-[5px] border-ink" : "border-ink/30")}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        aria-label="Colour theme"
        className="flex h-11 items-center gap-2.5 rounded-full border border-ivory/20 bg-ink/90 px-2 text-[0.88rem] sm:pr-4 font-medium text-ivory shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform active:scale-[0.97]"
      >
        <span aria-hidden="true" className="flex overflow-hidden rounded-full ring-1 ring-ivory/30">
          <span className="h-7 w-3.5 bg-champagne" />
          <span className="h-7 w-3.5 bg-ivory" />
        </span>
        <span className="hidden sm:inline">Theme</span>
      </button>
    </div>
  );
}
