import { OutputFormatType, outputFormats } from '@/data/flyerData';
import { Square, Smartphone } from 'lucide-react';

const formatIcons: Record<OutputFormatType, React.ReactNode> = {
  'instagram-feed': <Square className="w-4 h-4" />,
  'tiktok-story': <Smartphone className="w-4 h-4" />,
};

interface FormatSelectorProps {
  selected: OutputFormatType;
  onSelect: (format: OutputFormatType) => void;
}

export const FormatSelector = ({ selected, onSelect }: FormatSelectorProps) => {
  return (
    <div>
      <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
        <Smartphone className="w-4 h-4" />
        Format Output
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {outputFormats.map((format) => (
          <button
            key={format.id}
            onClick={() => onSelect(format.id)}
            className={`
              p-3 rounded-lg border-2 transition-all text-left
              ${selected === format.id 
                ? 'border-primary bg-primary/10' 
                : 'border-border hover:border-primary/50 bg-background'
              }
            `}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-primary">{formatIcons[format.id]}</span>
              <span className="font-medium text-sm text-foreground">{format.name}</span>
            </div>
            <p className="text-xs text-muted-foreground">{format.description}</p>
            <p className="text-xs text-muted-foreground mt-1">{format.aspectRatio}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
