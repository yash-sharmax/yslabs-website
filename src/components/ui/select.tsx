"use client";
import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { cn } from "@/lib/utils";
import { YsCheck } from "@/components/icons";
const Select = SelectPrimitive.Root;
const SelectValue = SelectPrimitive.Value;
function SelectTrigger({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger data-slot="select-trigger" className={cn("console-select flex h-12 w-full items-center justify-between gap-2 px-4 text-left text-[15px] outline-none focus-visible:ring-[3px] focus-visible:ring-[#8fce00]/50 data-[placeholder]:opacity-55 [&>span]:truncate", className)} {...props}>
      {children}
      <SelectPrimitive.Icon asChild><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5f9400" strokeWidth="2.4" strokeLinecap="round" aria-hidden className="shrink-0"><path d="m5 9 7 7 7-7" /></svg></SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}
function SelectContent({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content data-slot="select-content" position="popper" sideOffset={6} className={cn("ys-cut-panel z-[80] max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden border border-[#0a1633]/15 bg-white p-1.5 text-[#0a1633] shadow-[7px_7px_0_rgba(10,22,51,.14)] dark:border-white/15 dark:bg-[#0a1633] dark:text-white", className)} {...props}>
        <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}
function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item data-slot="select-item" className={cn("ys-cut-tile relative flex cursor-pointer select-none items-center gap-2 px-3 py-2.5 text-[14px] font-semibold outline-none data-[highlighted]:bg-[#8fce00]/25 data-[state=checked]:bg-[#0a1633] data-[state=checked]:text-white dark:data-[state=checked]:bg-[#8fce00] dark:data-[state=checked]:text-[#0a1633]", className)} {...props}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="ml-auto"><YsCheck size={15} /></SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
export { Select, SelectValue, SelectTrigger, SelectContent, SelectItem };
