"use client";

import { motion } from "framer-motion";
import { PROCESS } from "@/lib/data";
import { Reveal, SectionHead } from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        index="03"
        label="How we work"
        title={
          <>
            No jargon.{" "}
            <em className="font-serif font-semibold italic text-lime">
              No sales desk.
            </em>
          </>
        }
      />

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((p, i) => (
          <motion.div
            key={p.index}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-ink p-7 transition-colors duration-300 hover:bg-panel"
          >
            <div className="text-outline py-1 font-display text-5xl font-extrabold leading-none tracking-[0.04em] transition-all duration-300 group-hover:text-lime group-hover:[-webkit-text-stroke:0px]">
              {p.index}
            </div>
            <h3 className="mt-5 font-display text-xl font-bold leading-snug text-paper">
              {p.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">{p.desc}</p>
          </motion.div>
        ))}
      </div>

      <Reveal delay={0.15}>
        <p className="mt-8 max-w-2xl font-serif text-2xl font-medium italic leading-snug text-paper/85 sm:text-[1.7rem]">
          “You talk to the person who builds your tool — not a sales desk.”
        </p>
      </Reveal>
    </section>
  );
}
