import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const badgeVariants = cva("inline-flex items-center justify-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] w-fit whitespace-nowrap shrink-0 [&>svg]:size-3",{variants:{variant:{default:"bg-[#8fce00] text-[#0b0c0a] px-2.5 py-1",outline:"border border-current/25 px-2.5 py-1",ink:"bg-[#0b0c0a] text-[#f6f6f0] px-2.5 py-1",plain:""}},defaultVariants:{variant:"default"}});
function Badge({className,variant,asChild=false,...props}:React.ComponentProps<"span">&VariantProps<typeof badgeVariants>&{asChild?:boolean}){const Comp=asChild?Slot:"span";return <Comp data-slot="badge" className={cn(badgeVariants({variant}),className)} {...props}/>;}
export {Badge,badgeVariants};
