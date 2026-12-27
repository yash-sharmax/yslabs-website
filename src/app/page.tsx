import StudioHome from "@/components/StudioHome";
import CosmosHome from "@/components/CosmosHome";
import InnovateHome from "@/components/InnovateHome";

/* NEXT_PUBLIC_UI_VARIANT: "backup" = Acid Orbit, "innovate" = Dream/Build
   light-dark, anything else = current studio UI (yslabs.xyz). */
export default function Home() {
  const variant = process.env.NEXT_PUBLIC_UI_VARIANT;
  return (
    <main className="relative">
      {variant === "backup" ? (
        <CosmosHome />
      ) : variant === "innovate" ? (
        <InnovateHome />
      ) : (
        <StudioHome />
      )}
    </main>
  );
}
