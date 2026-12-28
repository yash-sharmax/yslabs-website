import * as React from "react";
import { cn } from "@/lib/utils";
function Input({className,type,...props}:React.ComponentProps<"input">){return <input type={type} data-slot="input" className={cn("flex h-11 w-full min-w-0 border border-black/20 bg-transparent px-3.5 py-2 text-[15px] shadow-none transition-[color,box-shadow] outline-none placeholder:opacity-40 focus-visible:border-[#74ad00] focus-visible:ring-[3px] focus-visible:ring-[#8fce00]/30 disabled:opacity-50",className)} {...props}/>;}
export {Input};
