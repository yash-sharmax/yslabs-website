"use client";
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";
function Tabs({className,...props}:React.ComponentProps<typeof TabsPrimitive.Root>){return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-4",className)} {...props}/>;}
function TabsList({className,...props}:React.ComponentProps<typeof TabsPrimitive.List>){return <TabsPrimitive.List data-slot="tabs-list" className={cn("inline-flex w-fit items-center gap-1 border border-current/20 p-1",className)} {...props}/>;}
function TabsTrigger({className,...props}:React.ComponentProps<typeof TabsPrimitive.Trigger>){return <TabsPrimitive.Trigger data-slot="tabs-trigger" className={cn("inline-flex h-9 items-center justify-center px-4 font-mono text-[12px] uppercase tracking-[0.12em] whitespace-nowrap transition-all data-[state=active]:bg-[#0b0c0a] data-[state=active]:text-[#f6f6f0] dark:data-[state=active]:bg-[#8fce00] dark:data-[state=active]:text-[#0b0c0a] disabled:opacity-50",className)} {...props}/>;}
function TabsContent({className,...props}:React.ComponentProps<typeof TabsPrimitive.Content>){return <TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 outline-none",className)} {...props}/>;}
export {Tabs,TabsList,TabsTrigger,TabsContent};
