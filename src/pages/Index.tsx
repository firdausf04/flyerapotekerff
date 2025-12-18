import { useState, useRef } from 'react';
import { LayoutSelector } from '@/components/LayoutSelector';
import { TopicSelector } from '@/components/TopicSelector';
import { PaletteSelector } from '@/components/PaletteSelector';
import { FlyerPreview } from '@/components/FlyerPreview';
import { 
  LayoutType, 
  TopicType, 
  PaletteType, 
  layouts, 
  topics, 
  palettes,
  getRandomTopic 
} from '@/data/flyerData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download, Shuffle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';

const Index = () => {
  const [selectedLayout, setSelectedLayout] = useState<LayoutType>('modern-grid');
  const [selectedTopic, setSelectedTopic] = useState<TopicType>('diabetes');
  const [selectedPalette, setSelectedPalette] = useState<PaletteType>('original-pharmacy');
  const [pharmacistName, setPharmacistName] = useState('Apt. Nama Anda');
  const previewRef = useRef<HTMLDivElement>(null);

  const currentTopic = selectedTopic === 'random' 
    ? getRandomTopic() 
    : topics.find(t => t.id === selectedTopic)!;
  const currentPalette = palettes.find(p => p.id === selectedPalette)!;

  const handleRandomize = () => {
    const randomLayout = layouts[Math.floor(Math.random() * layouts.length)];
    const randomTopic = topics.filter(t => t.id !== 'random')[Math.floor(Math.random() * (topics.length - 1))];
    const randomPalette = palettes[Math.floor(Math.random() * palettes.length)];
    
    setSelectedLayout(randomLayout.id);
    setSelectedTopic(randomTopic.id);
    setSelectedPalette(randomPalette.id);
    
    toast.success('Flyer diacak!', {
      description: `${randomLayout.name} • ${randomTopic.name} • ${randomPalette.name}`
    });
  };

  const handleDownload = async () => {
    const element = document.getElementById('flyer-preview');
    if (!element) return;

    try {
      toast.loading('Mengunduh flyer...');
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });
      
      const link = document.createElement('a');
      link.download = `flyer-${currentTopic.id}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      
      toast.dismiss();
      toast.success('Flyer berhasil diunduh!');
    } catch (error) {
      toast.dismiss();
      toast.error('Gagal mengunduh flyer');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <span className="text-xl">💊</span>
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-foreground">FlyerSehat</h1>
                <p className="text-xs text-muted-foreground">Generator Flyer Promosi Kesehatan</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleRandomize}
                className="gap-2"
              >
                <Shuffle className="w-4 h-4" />
                <span className="hidden sm:inline">Acak</span>
              </Button>
              <Button 
                size="sm"
                onClick={handleDownload}
                className="gap-2 gradient-primary text-primary-foreground border-0"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Unduh</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        <div className="grid lg:grid-cols-[380px_1fr] gap-6">
          {/* Sidebar - Controls */}
          <aside className="space-y-6">
            {/* Name Input */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <Label htmlFor="name" className="text-sm font-semibold mb-2 block">
                Nama Apoteker
              </Label>
              <Input
                id="name"
                value={pharmacistName}
                onChange={(e) => setPharmacistName(e.target.value)}
                placeholder="Apt. Nama Anda"
                className="bg-background"
              />
            </div>

            {/* Layout Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <LayoutSelector 
                selected={selectedLayout} 
                onSelect={setSelectedLayout} 
              />
            </div>

            {/* Topic Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <TopicSelector 
                selected={selectedTopic} 
                onSelect={setSelectedTopic} 
              />
            </div>

            {/* Palette Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <PaletteSelector 
                selected={selectedPalette} 
                onSelect={setSelectedPalette} 
              />
            </div>
          </aside>

          {/* Preview Area */}
          <div className="flex flex-col items-center">
            <div className="sticky top-24">
              <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Preview Flyer Instagram (1:1)</span>
              </div>
              <div ref={previewRef}>
                <FlyerPreview
                  layout={selectedLayout}
                  topic={currentTopic}
                  palette={currentPalette}
                  pharmacistName={pharmacistName}
                />
              </div>
              <p className="mt-4 text-xs text-center text-muted-foreground">
                Klik "Unduh" untuk menyimpan sebagai gambar PNG
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
