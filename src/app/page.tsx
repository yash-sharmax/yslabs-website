import StudioHome from "@/components/StudioHome";
import OriginalHome from "@/components/OriginalHome";

/* NEXT_PUBLIC_UI_VARIANT=backup -> sabse pehli original lime UI
   (yslabs-backup-ui.vercel.app). Default = main studio UI. */
export default function Home() {
  const variant = process.env.NEXT_PUBLIC_UI_VARIANT;
  return (
    <main className="relative">
      {variant === "backup" ? <OriginalHome /> : <StudioHome />}
    </main>
  );
}
