import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles, Copy, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Topic } from '@/data/flyerData';

interface CaptionGeneratorProps {
  topic: Topic;
}

export const CaptionGenerator = ({ topic }: CaptionGeneratorProps) => {
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCaption = async () => {
    if (topic.id === 'random') {
      toast.error('Pilih topik spesifik terlebih dahulu');
      return;
    }

    setIsGenerating(true);

    try {
      const { data, error } = await supabase.functions.invoke('generate-caption', {
        body: {
          topicName: topic.name,
          topicTitle: topic.title,
          tips: topic.tips,
        },
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setCaption(data.caption || '');
      setHashtags(data.hashtags || '');
      
      const charCount = (data.caption || '').length;
      toast.success(`Caption berhasil dibuat! (${charCount} karakter)`);
    } catch (error) {
      console.error('Error generating caption:', error);
      toast.error('Gagal membuat caption. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} berhasil disalin!`);
  };

  const copyAll = () => {
    const fullText = `${caption}\n\n${hashtags}`;
    navigator.clipboard.writeText(fullText);
    toast.success('Caption & hashtag berhasil disalin!');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          Generator Caption AI
        </Label>
      </div>

      <Button
        onClick={generateCaption}
        disabled={isGenerating || topic.id === 'random'}
        className="w-full gap-2"
        variant="outline"
      >
        {isGenerating ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            Membuat Caption...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Generate Caption (300-450 karakter)
          </>
        )}
      </Button>

      {caption && (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">
                Caption ({caption.length} karakter)
              </Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(caption, 'Caption')}
                className="h-6 px-2 text-xs"
              >
                <Copy className="w-3 h-3 mr-1" />
                Salin
              </Button>
            </div>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="min-h-[120px] text-sm bg-background resize-none"
              placeholder="Caption akan muncul di sini..."
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">Hashtags</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(hashtags, 'Hashtag')}
                className="h-6 px-2 text-xs"
              >
                <Copy className="w-3 h-3 mr-1" />
                Salin
              </Button>
            </div>
            <Textarea
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              className="min-h-[60px] text-sm bg-background resize-none"
              placeholder="Hashtag akan muncul di sini..."
            />
          </div>

          <Button
            onClick={copyAll}
            variant="secondary"
            size="sm"
            className="w-full gap-2"
          >
            <Copy className="w-4 h-4" />
            Salin Semua (Caption + Hashtag)
          </Button>
        </div>
      )}

      {topic.id === 'random' && (
        <p className="text-xs text-muted-foreground text-center">
          Pilih topik spesifik untuk generate caption
        </p>
      )}
    </div>
  );
};
