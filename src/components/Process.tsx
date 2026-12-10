"use client";

import { motion } from "framer-motion";
import { PROCESS } from "@/lib/data";
import { Reveal, SectionHead } from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        index="04"
        label="How we work"
        title={
          <>
            No jargon.{" "}
            <em className="font-serif font-normal italic text-gradient">
              No sales desk.
            </em>
          </>
        }
      />

      {/* vertical timeline — the thread runs down the rail */}
      <div className="relative mt-14">
        <span
          aria-hidden
          className="absolute bottom-2 left-[15px] top-2 w-[2px] bg-gradient-s sm:left-[27px]"
        />
        <ol className="space-y-10 sm:space-y-12">
          {PROCESS.map((p, i) => (
            <motion.li
              key={p.index}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex gap-5 sm:gap-8"
            >
              {/* node on the thread */}
              <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-gradient-s font-mono text-[11px] font-medium text-paper shadow-[0_0_20px_rgb(96_32_112/0.6)] ring-4 ring-ink sm:size-14 sm:text-sm">
                {p.index}
              </span>
              <div className="rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/50 sm:flex-1 sm:p-7">
                <h3 className="font-display text-xl font-bold leading-snug text-paper sm:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute sm:text-base">
                  {p.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      <Reveal delay={0.15}>
        <p className="mt-12 max-w-2xl border-l-[3px] border-transparent bg-gradient-to-b from-s-violet to-s-indigo bg-left bg-no-repeat pl-5 font-serif text-2xl italic leading-snug text-paper/85 [background-size:3px_100%] sm:text-[1.7rem]">
          “You talk to the person who builds your tool — not a sales desk.”
        </p>
      </Reveal>
    </section>
  );
}
