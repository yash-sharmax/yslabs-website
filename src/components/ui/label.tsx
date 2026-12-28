import * as React from "react";
import { cn } from "@/lib/utils";
function Label({className,...props}:React.ComponentProps<"label">){return <label data-slot="label" className={cn("flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] select-none",className)} {...props}/>;}
export {Label};
