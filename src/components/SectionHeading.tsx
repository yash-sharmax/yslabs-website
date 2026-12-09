import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  align?: "left" | "center";
  dark?: boolean;
};

/** Consistent section heading: small blue eyebrow, bold Sora title, muted desc. */
export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignCls}`}>
      <span
        className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase ${
          dark ? "text-cyan" : "text-blue"
        }`}
      >
        <span className={`h-px w-8 ${dark ? "bg-cyan" : "bg-blue"}`} aria-hidden="true" />
        {eyebrow}
        {align === "center" && (
          <span className={`h-px w-8 ${dark ? "bg-cyan" : "bg-blue"}`} aria-hidden="true" />
        )}
      </span>
      <h2
        className={`font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {desc ? (
        <p className={`text-base leading-relaxed sm:text-lg ${dark ? "text-slate-300" : "text-muted"}`}>
          {desc}
        </p>
      ) : null}
    </Reveal>
  );
}
