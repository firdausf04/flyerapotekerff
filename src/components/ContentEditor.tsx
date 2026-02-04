import { useState } from 'react';
import { Topic } from '@/data/flyerData';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RotateCcw, Plus, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ContentEditorProps {
  customTitle: string;
  customSubtitle: string;
  customTips: string[];
  originalTopic: Topic;
  onTitleChange: (value: string) => void;
  onSubtitleChange: (value: string) => void;
  onTipsChange: (tips: string[]) => void;
  onReset: () => void;
  // Second column customization
  secondColumnTitle?: string;
  secondColumnSubtitle?: string;
  onSecondColumnTitleChange?: (value: string) => void;
  onSecondColumnSubtitleChange?: (value: string) => void;
}

export const ContentEditor = ({
  customTitle,
  customSubtitle,
  customTips,
  originalTopic,
  onTitleChange,
  onSubtitleChange,
  onTipsChange,
  onReset,
  secondColumnTitle = 'Perhatikan',
  secondColumnSubtitle = 'Hal penting',
  onSecondColumnTitleChange,
  onSecondColumnSubtitleChange,
}: ContentEditorProps) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateContent = async () => {
    if (originalTopic.id === 'random') {
      toast.error('Pilih topik terlebih dahulu');
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          topicName: originalTopic.name,
          topicId: originalTopic.id,
        },
      });

      if (error) throw error;

      if (data.error) {
        toast.error(data.error);
        return;
      }

      if (data.title) onTitleChange(data.title);
      if (data.subtitle) onSubtitleChange(data.subtitle);
      if (data.tips && data.tips.length > 0) onTipsChange(data.tips);

      toast.success('Konten berhasil dibuat!');
    } catch (error) {
      console.error('Error generating content:', error);
      toast.error('Gagal membuat konten. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTipChange = (index: number, value: string) => {
    const newTips = [...customTips];
    newTips[index] = value;
    onTipsChange(newTips);
  };

  const handleAddTip = () => {
    if (customTips.length < 6) {
      onTipsChange([...customTips, 'Tips baru']);
    }
  };

  const handleRemoveTip = (index: number) => {
    if (customTips.length > 1) {
      const newTips = customTips.filter((_, i) => i !== index);
      onTipsChange(newTips);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold">Kustomisasi Konten</Label>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleGenerateContent}
            disabled={isGenerating || originalTopic.id === 'random'}
            className="h-8 px-2 text-xs gap-1"
          >
            {isGenerating ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            AI Generate
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-8 px-2 text-xs gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <Label htmlFor="custom-title" className="text-xs text-muted-foreground mb-1 block">
            Judul
          </Label>
          <Input
            id="custom-title"
            value={customTitle}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder={originalTopic.title}
            className="bg-background text-sm"
          />
        </div>

        <div>
          <Label htmlFor="custom-subtitle" className="text-xs text-muted-foreground mb-1 block">
            Subjudul
          </Label>
          <Input
            id="custom-subtitle"
            value={customSubtitle}
            onChange={(e) => onSubtitleChange(e.target.value)}
            placeholder={originalTopic.subtitle}
            className="bg-background text-sm"
          />
        </div>

        {/* Second Column Customization */}
        {onSecondColumnTitleChange && onSecondColumnSubtitleChange && (
          <div className="pt-3 border-t border-border mt-3">
            <Label className="text-xs font-semibold text-muted-foreground mb-2 block">
              Kolom Kedua (untuk layout 2 kolom)
            </Label>
            <div className="space-y-2">
              <div>
                <Label htmlFor="second-column-title" className="text-xs text-muted-foreground mb-1 block">
                  Judul Kolom 2
                </Label>
                <Input
                  id="second-column-title"
                  value={secondColumnTitle}
                  onChange={(e) => onSecondColumnTitleChange(e.target.value)}
                  placeholder="Perhatikan"
                  className="bg-background text-sm"
                />
              </div>
              <div>
                <Label htmlFor="second-column-subtitle" className="text-xs text-muted-foreground mb-1 block">
                  Subjudul Kolom 2
                </Label>
                <Input
                  id="second-column-subtitle"
                  value={secondColumnSubtitle}
                  onChange={(e) => onSecondColumnSubtitleChange(e.target.value)}
                  placeholder="Hal penting"
                  className="bg-background text-sm"
                />
              </div>
            </div>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-1">
            <Label className="text-xs text-muted-foreground">Tips ({customTips.length}/6)</Label>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAddTip}
              disabled={customTips.length >= 6}
              className="h-6 px-2 text-xs gap-1"
            >
              <Plus className="w-3 h-3" />
              Tambah
            </Button>
          </div>
          <div className="space-y-2">
            {customTips.map((tip, index) => (
              <div key={index} className="flex gap-2">
                <Textarea
                  value={tip}
                  onChange={(e) => handleTipChange(index, e.target.value)}
                  placeholder={`Tips ${index + 1}`}
                  className="bg-background text-sm min-h-[60px] flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveTip(index)}
                  disabled={customTips.length <= 1}
                  className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
