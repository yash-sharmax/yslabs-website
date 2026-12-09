"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS, FAQ_LABEL, FAQ_TITLE } from "@/lib/content";
import { Reveal } from "./Reveal";

/** FAQ — accordion with only true answers, all copy from content.ts. */
export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet-bright">
          [ {FAQ_LABEL} ]
        </div>
        <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-[0.01em] text-paper sm:text-5xl lg:text-6xl">
          {FAQ_TITLE}
        </h2>
      </Reveal>

      <div className="mt-12 space-y-3">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} delay={i * 0.06}>
              <div
                className={`glass-card overflow-hidden rounded-2xl transition-colors duration-300 ${
                  isOpen ? "border-violet/60" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span className="text-base font-medium leading-snug text-paper sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-violet/60 bg-violet/15 text-violet-bright"
                        : "border-line text-mute"
                    }`}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-6 text-sm leading-relaxed text-mute sm:px-6 sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
