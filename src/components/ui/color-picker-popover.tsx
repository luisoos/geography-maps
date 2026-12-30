import { ChevronDownIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverHeader, PopoverTrigger, PopoverTitle, PopoverDescription } from "./popover";
import { HexColorPicker } from "react-colorful";

export default function ColorPickerPopover({
  color,
  setColor,
  label,
  description,
}: {
  color: string;
  setColor: (color: string) => void;
  label: string;
  description: string;
}) {
  return (
    <Popover>
      <PopoverTrigger className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
        <div className="mr-0.5 h-3 w-3 rounded-full border" style={{ backgroundColor: color }} />
        <span>{label}</span>
        <ChevronDownIcon size={16} />
      </PopoverTrigger>
      <PopoverContent className="min-w-auto w-min">
        <PopoverHeader>
          <PopoverTitle>{label}</PopoverTitle>
          <PopoverDescription>{description}</PopoverDescription>
        </PopoverHeader>
        <HexColorPicker className="mt-2" color={color} onChange={setColor} />
      </PopoverContent>
    </Popover>
  );
}