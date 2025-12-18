import { palettes, PaletteType } from '@/data/flyerData';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PaletteSelectorProps {
  selected: PaletteType;
  onSelect: (palette: PaletteType) => void;
}

export const PaletteSelector = ({ selected, onSelect }: PaletteSelectorProps) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Palet Warna</h3>
      <ScrollArea className="h-[180px] pr-3">
        <div className="grid grid-cols-2 gap-2">
          {palettes.map((palette) => (
            <button
              key={palette.id}
              onClick={() => onSelect(palette.id)}
              className={cn(
                "flex flex-col gap-2 p-2.5 rounded-lg border text-left transition-smooth",
                "hover:border-primary/50 hover:shadow-card",
                selected === palette.id
                  ? "border-primary bg-accent shadow-card"
                  : "border-border bg-card"
              )}
            >
              <div className="flex gap-1">
                <div 
                  className="w-5 h-5 rounded-full border border-border/50" 
                  style={{ backgroundColor: palette.primary }}
                />
                <div 
                  className="w-5 h-5 rounded-full border border-border/50" 
                  style={{ backgroundColor: palette.secondary }}
                />
                <div 
                  className="w-5 h-5 rounded-full border border-border/50" 
                  style={{ backgroundColor: palette.accent }}
                />
              </div>
              <span className="text-[10px] font-medium text-foreground truncate">{palette.name}</span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
