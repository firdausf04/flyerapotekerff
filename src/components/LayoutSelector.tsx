import { useState } from 'react';
import { layouts, LayoutType, LayoutColumns } from '@/data/flyerData';
import { cn } from '@/lib/utils';
import { Grid3X3, CreditCard, Waves, FileText, Sparkles, Minus, MessageCircle, Square, Palette, Columns, Cross, Layers, Contrast, Box, Newspaper, MessagesSquare, LayoutGrid, FileCode, SplitSquareVertical, Lightbulb, LayoutDashboard, Clock, HelpCircle, Table, Building2, Blend, Users, Columns2, Columns3, RefreshCw } from 'lucide-react';

const layoutIcons: Record<LayoutType, React.ReactNode> = {
  'modern-grid': <Grid3X3 className="w-5 h-5" />,
  'modern-card': <CreditCard className="w-5 h-5" />,
  'abstract-shape': <Waves className="w-5 h-5" />,
  'paper-note': <FileText className="w-5 h-5" />,
  'neon-glow': <Sparkles className="w-5 h-5" />,
  'minimalist': <Minus className="w-5 h-5" />,
  'comic-pop': <MessageCircle className="w-5 h-5" />,
  'neo-brutalist': <Square className="w-5 h-5" />,
  'aurora-gradient': <Palette className="w-5 h-5" />,
  'split-screen': <Columns className="w-5 h-5" />,
  'first-aid': <Cross className="w-5 h-5" />,
  'glassmorphism': <Layers className="w-5 h-5" />,
  'duotone': <Contrast className="w-5 h-5" />,
  'claymorphism': <Box className="w-5 h-5" />,
  'editorial': <Newspaper className="w-5 h-5" />,
  'chat-bubble': <MessagesSquare className="w-5 h-5" />,
  'bento-grid': <LayoutGrid className="w-5 h-5" />,
  'medical-blueprint': <FileCode className="w-5 h-5" />,
  'do-dont': <SplitSquareVertical className="w-5 h-5" />,
  'problem-solution': <Lightbulb className="w-5 h-5" />,
  'icon-matrix': <LayoutDashboard className="w-5 h-5" />,
  'timeline': <Clock className="w-5 h-5" />,
  'qa-card': <HelpCircle className="w-5 h-5" />,
  'comparison-card': <Table className="w-5 h-5" />,
  'corporate-clean': <Building2 className="w-5 h-5" />,
  'gradient-mesh': <Blend className="w-5 h-5" />,
  'consultation-split': <Users className="w-5 h-5" />,
  'organic-wave': <Waves className="w-5 h-5" />,
  'classic-split': <Columns className="w-5 h-5" />,
  'geometric': <Box className="w-5 h-5" />,
  'comparison-bold': <RefreshCw className="w-5 h-5" />,
};

type ColumnFilter = 'all' | 1 | 2;

interface LayoutSelectorProps {
  selected: LayoutType;
  onSelect: (layout: LayoutType) => void;
}

export const LayoutSelector = ({ selected, onSelect }: LayoutSelectorProps) => {
  const [columnFilter, setColumnFilter] = useState<ColumnFilter>('all');

  const filteredLayouts = columnFilter === 'all' 
    ? layouts 
    : layouts.filter(layout => layout.columns === columnFilter);

  const filterOptions: { value: ColumnFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'all', label: 'Semua', icon: <LayoutGrid className="w-4 h-4" /> },
    { value: 1, label: '1 Kolom', icon: <Columns2 className="w-4 h-4" /> },
    { value: 2, label: '2 Kolom', icon: <Columns3 className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Layout Flyer</h3>
      
      {/* Column Filter */}
      <div className="flex gap-1 p-1 bg-muted rounded-lg">
        {filterOptions.map((option) => (
          <button
            key={String(option.value)}
            onClick={() => setColumnFilter(option.value)}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-all",
              columnFilter === option.value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option.icon}
            <span>{option.label}</span>
          </button>
        ))}
      </div>

      {/* Layout Grid */}
      <div className="grid grid-cols-2 gap-2 max-h-[240px] overflow-y-auto pr-1">
        {filteredLayouts.map((layout) => (
          <button
            key={layout.id}
            onClick={() => onSelect(layout.id)}
            className={cn(
              "flex flex-col items-start gap-1.5 p-3 rounded-lg border text-left transition-smooth",
              "hover:border-primary/50 hover:shadow-card",
              selected === layout.id
                ? "border-primary bg-accent shadow-card"
                : "border-border bg-card"
            )}
          >
            <div className="flex items-center justify-between w-full">
              <div className={cn(
                "p-2 rounded-md",
                selected === layout.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                {layoutIcons[layout.id]}
              </div>
              <span className={cn(
                "text-[10px] px-1.5 py-0.5 rounded-full",
                layout.columns === 1 
                  ? "bg-secondary text-secondary-foreground" 
                  : "bg-accent text-accent-foreground"
              )}>
                {layout.columns} Kolom
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">{layout.name}</p>
              <p className="text-[10px] text-muted-foreground line-clamp-1">{layout.description}</p>
            </div>
          </button>
        ))}
      </div>

      {filteredLayouts.length === 0 && (
        <p className="text-xs text-muted-foreground text-center py-4">
          Tidak ada layout dengan filter ini
        </p>
      )}
    </div>
  );
};
