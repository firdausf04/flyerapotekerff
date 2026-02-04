import { useState, useRef, useEffect } from 'react';
import { LayoutSelector } from '@/components/LayoutSelector';
import { TopicSelector } from '@/components/TopicSelector';
import { PaletteSelector } from '@/components/PaletteSelector';
import { FormatSelector } from '@/components/FormatSelector';
import { FlyerPreview } from '@/components/FlyerPreview';
import { ContentEditor } from '@/components/ContentEditor';
import { CaptionGenerator } from '@/components/CaptionGenerator';
import { ImageGenerator } from '@/components/ImageGenerator';
import { StyleEditor, StyleSettings, defaultStyleSettings } from '@/components/StyleEditor';
import { 
  LayoutType, 
  TopicType, 
  PaletteType, 
  OutputFormatType,
  layouts, 
  topics, 
  palettes,
  outputFormats,
  getRandomTopic,
  Topic
} from '@/data/flyerData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Download, Shuffle, Sparkles, Eye, X, Upload, Image } from 'lucide-react';
import { toast } from 'sonner';
import { toPng } from 'html-to-image';

const headerLabelOptions = [
  'Info Kesehatan',
  'Edukasi Kesehatan', 
  'Promosi Kesehatan',
  'Tips Kesehatan'
];

const professionOptions = [
  'Apoteker',
  'Tenaga Teknis Kefarmasian',
  'TTK',
  'Asisten Apoteker',
  'Farmasis',
];

const Index = () => {
  const [selectedLayout, setSelectedLayout] = useState<LayoutType>('modern-grid');
  const [selectedTopic, setSelectedTopic] = useState<TopicType>('diabetes');
  const [selectedPalette, setSelectedPalette] = useState<PaletteType>('original-pharmacy');
  const [selectedFormat, setSelectedFormat] = useState<OutputFormatType>('instagram-feed');
  const [pharmacistName, setPharmacistName] = useState('Apt. Nama Anda');
  const [headerLabel, setHeaderLabel] = useState('Info Kesehatan');
  const [pharmacyLogo, setPharmacyLogo] = useState<string | null>(null);
  const [showPharmacyLogo, setShowPharmacyLogo] = useState(true);
  const [professionTitle, setProfessionTitle] = useState('Apoteker');
  const [showProfession, setShowProfession] = useState(true);
  const [styleSettings, setStyleSettings] = useState<StyleSettings>(defaultStyleSettings);
  const previewRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  // Preview modal state
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);

  const originalTopic = selectedTopic === 'random' 
    ? getRandomTopic() 
    : topics.find(t => t.id === selectedTopic)!;

  // Custom content state
  const [customTitle, setCustomTitle] = useState(originalTopic.title);
  const [customSubtitle, setCustomSubtitle] = useState(originalTopic.subtitle);
  const [customTips, setCustomTips] = useState<string[]>(originalTopic.tips);
  
  // Second column customization state
  const [secondColumnTitle, setSecondColumnTitle] = useState('Perhatikan');
  const [secondColumnSubtitle, setSecondColumnSubtitle] = useState('Hal penting');

  // Update custom content when topic changes
  useEffect(() => {
    setCustomTitle(originalTopic.title);
    setCustomSubtitle(originalTopic.subtitle);
    setCustomTips([...originalTopic.tips]);
  }, [selectedTopic]);

  // Create modified topic with custom content
  const currentTopic: Topic = {
    ...originalTopic,
    title: customTitle,
    subtitle: customSubtitle,
    tips: customTips,
  };

  const currentPalette = palettes.find(p => p.id === selectedPalette)!;
  const currentFormatConfig = outputFormats.find(f => f.id === selectedFormat)!;

  const handleResetContent = () => {
    setCustomTitle(originalTopic.title);
    setCustomSubtitle(originalTopic.subtitle);
    setCustomTips([...originalTopic.tips]);
  };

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

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Ukuran file terlalu besar. Maksimal 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPharmacyLogo(reader.result as string);
        toast.success('Logo apotek berhasil diunggah!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setPharmacyLogo(null);
    if (logoInputRef.current) {
      logoInputRef.current.value = '';
    }
    toast.success('Logo apotek dihapus');
  };

  // Get dimensions based on format
  const getExportDimensions = () => {
    const isPortrait = selectedFormat === 'tiktok-story';
    return {
      width: isPortrait ? 338 : 600,
      height: isPortrait ? 600 : 600,
      exportWidth: currentFormatConfig.width,
      exportHeight: currentFormatConfig.height,
    };
  };

  // Generate image for preview or download using html-to-image
  const generateImage = async () => {
    const element = document.getElementById('flyer-preview');
    if (!element) return null;

    const { width, height, exportWidth, exportHeight } = getExportDimensions();
    const scaleFactor = exportWidth / width;

    const dataUrl = await toPng(element, {
      width,
      height,
      pixelRatio: scaleFactor,
      cacheBust: true,
      skipFonts: true, // Skip font embedding to avoid font-related errors
      style: {
        // Ensure fonts are applied inline
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      },
    });

    return dataUrl;
  };

  // Preview before download
  const handlePreview = async () => {
    setIsGeneratingPreview(true);
    setShowPreviewModal(true);

    try {
      const dataUrl = await generateImage();
      if (dataUrl) {
        setPreviewImageUrl(dataUrl);
      }
    } catch (error) {
      toast.error('Gagal membuat preview');
      console.error('Preview error:', error);
      setShowPreviewModal(false);
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  // Download from preview modal
  const handleDownloadFromPreview = () => {
    if (!previewImageUrl) return;

    const link = document.createElement('a');
    link.download = `flyer-${currentTopic.id}-${selectedFormat}-${Date.now()}.png`;
    link.href = previewImageUrl;
    link.click();

    toast.success(`Flyer berhasil diunduh! (${currentFormatConfig.width}x${currentFormatConfig.height}px)`);
    setShowPreviewModal(false);
  };

  // Direct download
  const handleDownload = async () => {
    try {
      toast.loading('Mengunduh flyer...');
      const dataUrl = await generateImage();
      
      if (dataUrl) {
        const link = document.createElement('a');
        link.download = `flyer-${currentTopic.id}-${selectedFormat}-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();

        toast.dismiss();
        toast.success(`Flyer berhasil diunduh! (${currentFormatConfig.width}x${currentFormatConfig.height}px)`);
      }
    } catch (error) {
      toast.dismiss();
      toast.error('Gagal mengunduh flyer');
      console.error('Download error:', error);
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
                variant="outline"
                size="sm"
                onClick={handlePreview}
                className="gap-2"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Preview</span>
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
                Nama
              </Label>
              <Input
                id="name"
                value={pharmacistName}
                onChange={(e) => setPharmacistName(e.target.value)}
                placeholder="Apt. Nama Anda"
                className="bg-background"
              />
            </div>

            {/* Profession Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-semibold">Profesi</Label>
                <div className="flex items-center gap-2">
                  <Label htmlFor="show-profession" className="text-xs text-muted-foreground">Tampilkan</Label>
                  <Switch
                    id="show-profession"
                    checked={showProfession}
                    onCheckedChange={setShowProfession}
                  />
                </div>
              </div>
              <Select value={professionTitle} onValueChange={setProfessionTitle}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Pilih profesi" />
                </SelectTrigger>
                <SelectContent>
                  {professionOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-2">
                Atau ketik profesi custom:
              </p>
              <Input
                value={professionTitle}
                onChange={(e) => setProfessionTitle(e.target.value)}
                placeholder="Profesi custom..."
                className="bg-background mt-1"
              />
            </div>

            {/* Header Label Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <Label className="text-sm font-semibold mb-2 block">
                Label Header
              </Label>
              <Select value={headerLabel} onValueChange={setHeaderLabel}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Pilih label header" />
                </SelectTrigger>
                <SelectContent>
                  {headerLabelOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Pharmacy Logo Upload */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-sm font-semibold">Logo Apotek</Label>
                <div className="flex items-center gap-2">
                  <Label htmlFor="show-logo" className="text-xs text-muted-foreground">Tampilkan</Label>
                  <Switch
                    id="show-logo"
                    checked={showPharmacyLogo}
                    onCheckedChange={setShowPharmacyLogo}
                  />
                </div>
              </div>
              
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
                id="logo-upload"
              />
              
              {pharmacyLogo ? (
                <div className="space-y-3">
                  <div className="relative w-full h-20 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                    <img 
                      src={pharmacyLogo} 
                      alt="Logo Apotek" 
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 gap-2"
                      onClick={() => logoInputRef.current?.click()}
                    >
                      <Upload className="w-4 h-4" />
                      Ganti Logo
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleRemoveLogo}
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <Button 
                  variant="outline" 
                  className="w-full gap-2 h-20 border-dashed"
                  onClick={() => logoInputRef.current?.click()}
                >
                  <Image className="w-5 h-5" />
                  <span>Upload Logo Apotek</span>
                </Button>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                Format: JPG, PNG. Maks: 5MB
              </p>
            </div>

            {/* Format Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <FormatSelector 
                selected={selectedFormat} 
                onSelect={setSelectedFormat} 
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

            {/* Content Editor */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <ContentEditor
                customTitle={customTitle}
                customSubtitle={customSubtitle}
                customTips={customTips}
                originalTopic={originalTopic}
                onTitleChange={setCustomTitle}
                onSubtitleChange={setCustomSubtitle}
                onTipsChange={setCustomTips}
                onReset={handleResetContent}
                secondColumnTitle={secondColumnTitle}
                secondColumnSubtitle={secondColumnSubtitle}
                onSecondColumnTitleChange={setSecondColumnTitle}
                onSecondColumnSubtitleChange={setSecondColumnSubtitle}
              />
            </div>

            {/* Style Editor */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <StyleEditor
                settings={styleSettings}
                onChange={setStyleSettings}
                onReset={() => setStyleSettings(defaultStyleSettings)}
              />
            </div>

            {/* Palette Selector */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <PaletteSelector 
                selected={selectedPalette} 
                onSelect={setSelectedPalette} 
              />
            </div>

            {/* Caption Generator */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <CaptionGenerator topic={currentTopic} />
            </div>

            {/* Image Generator */}
            <div className="p-4 rounded-xl border border-border bg-card shadow-card">
              <ImageGenerator topic={currentTopic} />
            </div>
          </aside>

          {/* Preview Area */}
          <div className="flex flex-col items-center">
            <div className="sticky top-24">
              <div className="mb-4 flex items-center justify-between gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>Preview {currentFormatConfig.name} ({currentFormatConfig.aspectRatio})</span>
                </div>
              </div>
              <div className="overflow-auto max-w-full" ref={previewRef}>
                <FlyerPreview
                  layout={selectedLayout}
                  topic={currentTopic}
                  palette={currentPalette}
                  pharmacistName={pharmacistName}
                  headerLabel={headerLabel}
                  pharmacyLogo={pharmacyLogo}
                  showPharmacyLogo={showPharmacyLogo}
                  professionTitle={professionTitle}
                  showProfession={showProfession}
                  styleSettings={styleSettings}
                  format={selectedFormat}
                  secondColumnTitle={secondColumnTitle}
                  secondColumnSubtitle={secondColumnSubtitle}
                />
              </div>
              <p className="mt-4 text-xs text-center text-muted-foreground">
                Output: {currentFormatConfig.width}×{currentFormatConfig.height}px
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Preview Modal */}
      <Dialog open={showPreviewModal} onOpenChange={setShowPreviewModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Preview Hasil Download ({currentFormatConfig.name})
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex flex-col items-center">
            {isGeneratingPreview ? (
              <div className="w-full aspect-square max-w-[500px] bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Generating preview...</p>
                </div>
              </div>
            ) : previewImageUrl ? (
              <div className="w-full max-w-[500px]">
                <img 
                  src={previewImageUrl} 
                  alt="Preview hasil download"
                  className="w-full rounded-lg shadow-lg"
                  style={{ maxHeight: '70vh', objectFit: 'contain' }}
                />
                <p className="mt-2 text-xs text-center text-muted-foreground">
                  Output: {currentFormatConfig.width}×{currentFormatConfig.height}px
                </p>
              </div>
            ) : null}
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowPreviewModal(false)}>
              <X className="w-4 h-4 mr-2" />
              Tutup
            </Button>
            <Button 
              onClick={handleDownloadFromPreview}
              disabled={!previewImageUrl || isGeneratingPreview}
              className="gradient-primary text-primary-foreground border-0"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Sekarang
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
