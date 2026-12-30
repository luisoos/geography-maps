'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

type BackToHomeProps = {
  href: string;
  label: string;
  variant?: 'default' | 'glass';
  className?: string;
};

export function BackToHome({
  href,
  label,
  variant = 'default',
  className,
}: BackToHomeProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex w-fit items-center gap-1.5 text-sm font-medium outline-none transition-[transform,color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
        variant === 'glass'
          ? 'trade-glass h-9 rounded-full px-3.5 text-[13px] text-[#2b3138] hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-[#0a84ff]/50'
          : 'rounded-md px-1.5 py-1 -ml-1.5 text-muted-foreground hover:bg-accent/70 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50',
        className,
      )}
    >
      <ArrowLeft
        className="size-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5"
        aria-hidden="true"
      />
      <span>{label}</span>
    </Link>
  );
}
