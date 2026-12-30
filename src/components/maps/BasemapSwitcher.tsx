'use client';

import {
  Check,
  ChevronDown,
  Layers,
  Map as MapIcon,
  Mountain,
  Satellite,
  Contrast,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  BASEMAP_GROUPS,
  BASEMAPS_BY_ID,
  type BasemapCategory,
  type BasemapId,
} from '@/lib/maps/basemaps';
import { cn } from '@/lib/utils';

type BasemapSwitcherProps = {
  value: BasemapId;
  onChange: (id: BasemapId) => void;
  lang: 'de' | 'en';
  variant?: 'default' | 'glass';
  align?: 'start' | 'end' | 'center';
  className?: string;
};

function CategoryIcon({ category, className }: { category: BasemapCategory; className?: string }) {
  switch (category) {
    case 'satellite':
      return <Satellite className={className} aria-hidden="true" />;
    case 'terrain':
      return <Mountain className={className} aria-hidden="true" />;
    case 'data':
      return <Contrast className={className} aria-hidden="true" />;
    case 'street':
    default:
      return <MapIcon className={className} aria-hidden="true" />;
  }
}

export function BasemapSwitcher({
  value,
  onChange,
  lang,
  variant = 'default',
  align = 'end',
  className,
}: BasemapSwitcherProps) {
  const active = BASEMAPS_BY_ID[value];
  const ariaLabel = lang === 'de' ? 'Kartenstil wählen' : 'Choose map style';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={ariaLabel}
        className={cn(
          'inline-flex cursor-pointer items-center gap-2 text-sm font-medium outline-none transition-[transform,background-color,box-shadow,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
          variant === 'glass'
            ? 'trade-glass h-9 rounded-full px-3.5 text-[13px] text-[#2b3138] hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-[#0a84ff]/50'
            : 'h-8 rounded-md border border-border/70 bg-background/95 px-2.5 text-xs text-foreground shadow-sm backdrop-blur-sm hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50',
          className,
        )}
      >
        <Layers className={variant === 'glass' ? 'size-3.5 text-[#52606d]' : 'size-3.5 text-muted-foreground'} aria-hidden="true" />
        <span className="max-w-[140px] truncate">{active.label[lang]}</span>
        <ChevronDown className={variant === 'glass' ? 'size-3.5 text-[#6b7480]' : 'size-3.5 text-muted-foreground'} aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        sideOffset={6}
        className={cn(
          'w-60 rounded-xl p-1.5',
          variant === 'glass'
            ? 'border border-black/[0.08] bg-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-2xl ring-0 text-[#1c2126]'
            : 'bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10',
        )}
      >
        {BASEMAP_GROUPS.map((group, groupIdx) => (
          <div key={group.provider}>
            {groupIdx > 0 && <DropdownMenuSeparator className="my-1.5" />}
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                {group.label}
              </DropdownMenuLabel>
              {group.items.map((item) => {
                const isSelected = item.id === value;
                return (
                  <DropdownMenuItem
                    key={item.id}
                    onClick={() => onChange(item.id)}
                    className={cn(
                      'flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors',
                      isSelected && (variant === 'glass' ? 'bg-black/[0.06] font-medium text-[#111519]' : 'bg-accent font-medium text-accent-foreground'),
                    )}
                  >
                    <CategoryIcon
                      category={item.category}
                      className="size-3.5 shrink-0 text-muted-foreground"
                    />
                    <span className="flex-1 truncate">{item.label[lang]}</span>
                    {isSelected && (
                      <Check className="size-3.5 shrink-0 text-foreground" aria-hidden="true" />
                    )}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
