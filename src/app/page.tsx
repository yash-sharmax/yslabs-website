import StudioHome from "@/components/StudioHome";
import OriginalHome from "@/components/OriginalHome";
import InnovateHome from "@/components/InnovateHome";

/* NEXT_PUBLIC_UI_VARIANT: "backup" = sabse pehli original lime UI, "innovate" = Dream/Build
   light-dark, anything else = current studio UI (yslabs.xyz). */
export default function Home() {
  const variant = process.env.NEXT_PUBLIC_UI_VARIANT;
  return (
    <main className="relative">
      {variant === "backup" ? (
        <OriginalHome />
      ) : variant === "innovate" ? (
        <InnovateHome />
      ) : (
        <StudioHome />
      )}
    </main>
  );
}
