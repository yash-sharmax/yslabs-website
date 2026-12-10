"use client";

import { useEffect, useState } from "react";

/**
 * ChapterNav — the scroll journey's chapter indicator + per-chapter
 * background tint.
 *
 * The page is one story in four chapters (01 About, 02 Work, 03 Services,
 * 04 Contact). A fixed side rail (desktop only) shows the chapters with
 * the current one highlighted; an IntersectionObserver watching a
 * slightly-below-centre band of the viewport (55–65%) decides which
 * chapter is current, so the next chapter activates as soon as its top
 * enters the lower middle — the old centred 45–55% band lagged a full
 * section behind (it still showed 03 Services while the user was
 * already in FAQ). The last-seen chapter stays active through the
 * unnumbered strips between Services and Contact. Clicking a chapter
 * jumps to it via the native anchor (CSS smooth scroll).
 *
 * The same active chapter drives a faint full-screen tint wash (fixed,
 * pointer-events-none, opacity crossfade only) so the background tone
 * shifts subtly per chapter. No scroll listeners here — only the
 * IntersectionObserver. The logo is not touched by any of this.
 */

const CHAPTERS = [
  { id: "about", num: "01", label: "About" },
  { id: "work", num: "02", label: "Work" },
  { id: "services", num: "03", label: "Services" },
  { id: "contact", num: "04", label: "Contact" },
] as const;

const TINTS: { id: string; bg: string }[] = [
  {
    id: "about",
    bg: "radial-gradient(640px 420px at 85% 8%, rgba(139, 92, 246, 0.12), transparent 70%)",
  },
  {
    id: "work",
    bg: "radial-gradient(720px 520px at 8% 32%, rgba(99, 102, 241, 0.12), transparent 70%)",
  },
  {
    id: "services",
    bg: "radial-gradient(720px 520px at 92% 58%, rgba(139, 92, 246, 0.13), transparent 70%)",
  },
  {
    id: "contact",
    bg: "radial-gradient(820px 620px at 50% 82%, rgba(99, 102, 241, 0.12), transparent 70%)",
  },
];

export default function ChapterNav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-55% 0px -35% 0px" },
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Crossfade the tint wash to the active chapter (opacity only).
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-chapter-tint]").forEach((el) => {
      el.style.opacity = el.dataset.chapterTint === active ? "1" : "0";
    });
  }, [active]);

  return (
    <>
      {/* Chapter tint wash — fixed, above the page, pointer-events none.
          All layers start invisible; the active chapter fades in. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-30">
        {TINTS.map((t) => (
          <div
            key={t.id}
            data-chapter-tint={t.id}
            className="absolute inset-0 opacity-0 transition-opacity duration-1000"
            style={{ background: t.bg }}
          />
        ))}
      </div>

      {/* Side chapter rail — desktop only, dim until a chapter is active.
          A frosted glass chip with a vertical depth track: the violet fill
          grows top -> bottom with page scroll (driven by ScrollEffects),
          so the rail reads like a depth meter for how far inside the
          site you are. */}
      <nav
        aria-label="Chapters"
        className={`glass-panel fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 rounded-2xl border border-line px-4 py-5 transition-opacity duration-500 lg:flex ${
          active ? "opacity-100" : "opacity-50"
        }`}
      >
        {/* depth track — runs down the right edge, behind the chapter dashes */}
        <div
          aria-hidden
          className="absolute bottom-5 right-4 top-5 w-px bg-white/10"
        >
          <div
            id="chapter-depth-fill"
            className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-violet to-indigo shadow-[0_0_8px_rgba(139,92,246,0.8)]"
            style={{ transform: "scaleY(0)" }}
          />
        </div>
        {CHAPTERS.map((c) => {
          const isActive = active === c.id;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex items-center gap-3"
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                  isActive
                    ? "text-violet-bright"
                    : "text-mute group-hover:text-paper"
                }`}
              >
                {c.num} {c.label}
              </span>
              <span
                aria-hidden
                className={`h-px transition-all duration-300 ${
                  isActive
                    ? "w-10 bg-violet shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                    : "w-5 bg-line group-hover:w-7 group-hover:bg-mute"
                }`}
              />
            </a>
          );
        })}
        {/* depth readout — how deep inside the site you are */}
        <div className="relative mt-1 flex items-center gap-2 border-t border-line/60 pt-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
            Depth
          </span>
          <span
            id="chapter-depth-label"
            className="font-mono text-[10px] tracking-[0.18em] text-violet-bright"
          >
            00%
          </span>
        </div>
      </nav>
    </>
  );
}
