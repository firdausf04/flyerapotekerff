import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Sparkles, Download, RefreshCw, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Topic } from '@/data/flyerData';

interface ImageGeneratorProps {
  topic: Topic;
}

export const ImageGenerator = ({ topic }: ImageGeneratorProps) => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const generateImage = async () => {
    if (topic.id === 'random' && !customPrompt) {
      toast.error('Pilih topik spesifik atau masukkan prompt kustom');
      return;
    }

    setIsGenerating(true);

    try {
      const { data, error } = await supabase.functions.invoke('generate-image', {
        body: {
          topicName: customPrompt || topic.name,
          prompt: customPrompt || undefined,
        },
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      if (data.imageUrl) {
        setGeneratedImage(data.imageUrl);
        toast.success('Gambar berhasil dibuat!');
      }
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Gagal membuat gambar. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;

    const link = document.createElement('a');
    link.download = `ai-image-${topic.id}-${Date.now()}.png`;
    link.href = generatedImage;
    link.click();
    toast.success('Gambar berhasil diunduh!');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-primary" />
          Generator Gambar AI
        </Label>
      </div>

      <div className="space-y-3">
        <div>
          <Label htmlFor="custom-prompt" className="text-xs text-muted-foreground mb-1 block">
            Prompt Kustom (Opsional)
          </Label>
          <Input
            id="custom-prompt"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder={`Contoh: Ilustrasi ${topic.name}`}
            className="bg-background text-sm"
          />
        </div>

        <Button
          onClick={generateImage}
          disabled={isGenerating || (topic.id === 'random' && !customPrompt)}
          className="w-full gap-2"
          variant="outline"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Membuat Gambar...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Gambar AI
            </>
          )}
        </Button>

        {generatedImage && (
          <div className="space-y-3">
            <div className="relative rounded-lg overflow-hidden bg-muted">
              <img 
                src={generatedImage} 
                alt="AI Generated" 
                className="w-full h-auto"
              />
            </div>
            <Button
              onClick={downloadImage}
              variant="secondary"
              size="sm"
              className="w-full gap-2"
            >
              <Download className="w-4 h-4" />
              Unduh Gambar
            </Button>
          </div>
        )}

        {topic.id === 'random' && !customPrompt && (
          <p className="text-xs text-muted-foreground text-center">
            Pilih topik spesifik atau masukkan prompt kustom
          </p>
        )}
      </div>
    </div>
  );
};
