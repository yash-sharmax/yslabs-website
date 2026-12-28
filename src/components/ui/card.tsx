import * as React from "react";
import { cn } from "@/lib/utils";
function Card({className,...props}:React.ComponentProps<"div">){return <div data-slot="card" className={cn("studio-card flex flex-col gap-6 border border-black/12 py-6 shadow-[6px_6px_0_rgba(11,12,10,0.08)]",className)} {...props}/>;}
function CardHeader({className,...props}:React.ComponentProps<"div">){return <div data-slot="card-header" className={cn("grid auto-rows-min items-start gap-2 px-6",className)} {...props}/>;}
function CardTitle({className,...props}:React.ComponentProps<"div">){return <div data-slot="card-title" className={cn("leading-none font-bold tracking-tight",className)} {...props}/>;}
function CardDescription({className,...props}:React.ComponentProps<"div">){return <div data-slot="card-description" className={cn("text-sm opacity-65",className)} {...props}/>;}
function CardContent({className,...props}:React.ComponentProps<"div">){return <div data-slot="card-content" className={cn("px-6",className)} {...props}/>;}
function CardFooter({className,...props}:React.ComponentProps<"div">){return <div data-slot="card-footer" className={cn("flex items-center px-6",className)} {...props}/>;}
export {Card,CardHeader,CardFooter,CardTitle,CardDescription,CardContent};
