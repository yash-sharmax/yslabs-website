"use client";
import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";
function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-2", className)} {...props} />;
}
function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item data-slot="radio-group-item" className={cn("aspect-square h-4 w-4 shrink-0 rounded-full border border-[#0a1633]/40 text-[#5f9400] outline-none focus-visible:ring-[3px] focus-visible:ring-[#8fce00]/50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/40", className)} {...props}>
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center"><span className="h-2 w-2 rotate-45 bg-[#8fce00]" /></RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
export { RadioGroup, RadioGroupItem };
