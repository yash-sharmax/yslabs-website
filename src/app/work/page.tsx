import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Work from "@/components/Work";
import { WORK_DESC, WORK_HEADING } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Work — YS Labs",
  description:
    "Selected digital projects developed by YS Labs: YS Store, Life Game, MathMitra and Staff Manager — all live today.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Our Work" title={WORK_HEADING} desc={WORK_DESC} />
      <Work />
    </>
  );
}
