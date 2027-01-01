import {
  Bomb,
  Cog,
  Cpu,
  Factory,
  FlaskConical,
  GraduationCap,
  Landmark,
  Pickaxe,
  Ship,
  ShoppingBag,
  Swords,
  Wheat,
  type LucideIcon,
} from 'lucide-react';
import type { SymbolKey } from '@/lib/ruhr-atlas/data';

type Props = { symbol: SymbolKey; size?: number; color?: string; className?: string };

const SYMBOL_ICONS: Record<SymbolKey, LucideIcon> = {
  mining: Pickaxe,
  steel: Factory,
  chemistry: FlaskConical,
  armament: Swords,
  machines: Cog,
  harbor: Ship,
  agriculture: Wheat,
  trade: ShoppingBag,
  university: GraduationCap,
  culture: Landmark,
  technology: Cpu,
  'war-destruction': Bomb,
};

export function AtlasSymbol({
  symbol,
  size = 18,
  color = 'currentColor',
  className,
}: Props) {
  const Icon = SYMBOL_ICONS[symbol];
  return (
    <Icon
      size={size}
      color={color}
      strokeWidth={1.5}
      className={className}
      aria-hidden="true"
    />
  );
}
