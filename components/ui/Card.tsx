"use client";

import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  variant?: "canvas" | "soft";
}

export default function Card({ className, children, variant = "canvas" }: CardProps) {
  return (
    <div 
      className={cn(
        "group relative rounded-[22px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden",
        variant === "canvas" 
          ? "bg-white border border-hairline-soft shadow-soft hover:border-hairline hover:shadow-lift hover:-translate-y-1" 
          : "bg-soft-cloud border border-transparent hover:border-hairline hover:bg-white",
        className
      )}
    >
      {children}
    </div>
  );
}

interface ImageCardProps extends CardProps {
  imageSrc: string;
  imageAlt: string;
  badge?: string;
  actionText?: string;
}

export function ImageCard({ 
  imageSrc, 
  imageAlt, 
  badge,
  actionText = "Explore",
  className, 
  children 
}: ImageCardProps) {
  return (
    <div 
      className={cn(
        "group relative bg-white border border-hairline-soft rounded-[22px] overflow-hidden shadow-soft transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:border-hairline hover:shadow-lift hover:-translate-y-1",
        className
      )}
    >
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-soft-cloud overflow-hidden">
        <Image 
          src={imageSrc} 
          alt={imageAlt} 
          fill 
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
        />
        
        {/* Subtle bottom vignette for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        
        {/* Nike Badge Promo (Top-Left Pill) */}
        {badge && (
          <div className="absolute top-4 left-4 z-10 px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-hairline-soft text-ink text-[12px] font-semibold tracking-wider uppercase">
            {badge}
          </div>
        )}

        {/* Nike On-Image Action Pill (Bottom-Right) */}
        <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-ink text-xs font-semibold shadow-sm transition-all duration-300 group-hover:bg-ink group-hover:text-brand-bright">
          <span>{actionText}</span>
          <ArrowUpRight weight="bold" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
      
      <div className="relative z-10 p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
}

interface CardContentProps {
  className?: string;
  children: React.ReactNode;
}

export function CardContent({ className, children }: CardContentProps) {
  return (
    <div className={cn("p-6 sm:p-8", className)}>
      {children}
    </div>
  );
}
