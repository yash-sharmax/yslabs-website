"use client";
import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { YsPlus } from "@/components/icons";
import { cn } from "@/lib/utils";
function Accordion({...props}:React.ComponentProps<typeof AccordionPrimitive.Root>){return <AccordionPrimitive.Root data-slot="accordion" {...props}/>;}
function AccordionItem({className,...props}:React.ComponentProps<typeof AccordionPrimitive.Item>){return <AccordionPrimitive.Item data-slot="accordion-item" className={cn("border-b border-current/15",className)} {...props}/>;}
function AccordionTrigger({className,children,...props}:React.ComponentProps<typeof AccordionPrimitive.Trigger>){return <AccordionPrimitive.Header className="flex"><AccordionPrimitive.Trigger data-slot="accordion-trigger" className={cn("group flex flex-1 items-start justify-between gap-4 py-5 text-left font-semibold transition-all outline-none [&[data-state=open]>span]:rotate-45",className)} {...props}>{children}<span className="ys-cut-tile pointer-events-none flex size-8 shrink-0 items-center justify-center bg-[#8fce00]/25 text-[#5f9400] transition-transform duration-300"><YsPlus size={17} /></span></AccordionPrimitive.Trigger></AccordionPrimitive.Header>;}
function AccordionContent({className,children,...props}:React.ComponentProps<typeof AccordionPrimitive.Content>){return <AccordionPrimitive.Content data-slot="accordion-content" className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down" {...props}><div className={cn("pb-5",className)}>{children}</div></AccordionPrimitive.Content>;}
export {Accordion,AccordionItem,AccordionTrigger,AccordionContent};
