import { topics, TopicType } from '@/data/flyerData';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TopicSelectorProps {
  selected: TopicType;
  onSelect: (topic: TopicType) => void;
}

export const TopicSelector = ({ selected, onSelect }: TopicSelectorProps) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Topik Kesehatan</h3>
      <ScrollArea className="h-[220px] pr-3">
        <div className="grid grid-cols-1 gap-1.5">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => onSelect(topic.id)}
              className={cn(
                "flex items-center gap-3 p-2.5 rounded-lg border text-left transition-smooth",
                "hover:border-primary/50 hover:shadow-card",
                selected === topic.id
                  ? "border-primary bg-accent shadow-card"
                  : "border-border bg-card"
              )}
            >
              <span className="text-lg flex-shrink-0">{topic.icon}</span>
              <span className="text-xs font-medium text-foreground truncate">{topic.name}</span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
