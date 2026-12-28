import * as React from "react";
import { cn } from "@/lib/utils";
function Textarea({className,...props}:React.ComponentProps<"textarea">){return <textarea data-slot="textarea" className={cn("flex min-h-24 w-full border border-black/20 bg-transparent px-3.5 py-3 text-[15px] outline-none placeholder:opacity-40 focus-visible:border-[#74ad00] focus-visible:ring-[3px] focus-visible:ring-[#8fce00]/30 disabled:opacity-50",className)} {...props}/>;}
export {Textarea};
