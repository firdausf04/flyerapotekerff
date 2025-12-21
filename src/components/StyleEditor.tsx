import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Settings2 } from 'lucide-react';

export interface StyleSettings {
  titleSize: number;
  subtitleSize: number;
  tipSize: number;
  badgeSize: number;
  shapeScale: number;
}

export const defaultStyleSettings: StyleSettings = {
  titleSize: 100,
  subtitleSize: 100,
  tipSize: 100,
  badgeSize: 100,
  shapeScale: 100,
};

interface StyleEditorProps {
  settings: StyleSettings;
  onChange: (settings: StyleSettings) => void;
  onReset: () => void;
}

export const StyleEditor = ({ settings, onChange, onReset }: StyleEditorProps) => {
  const handleChange = (key: keyof StyleSettings, value: number[]) => {
    onChange({ ...settings, [key]: value[0] });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-primary" />
          <Label className="text-sm font-semibold">Pengaturan Style</Label>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="space-y-4">
        {/* Title Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Ukuran Judul</Label>
            <span className="text-xs font-medium">{settings.titleSize}%</span>
          </div>
          <Slider
            value={[settings.titleSize]}
            onValueChange={(v) => handleChange('titleSize', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>

        {/* Subtitle Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Ukuran Subjudul</Label>
            <span className="text-xs font-medium">{settings.subtitleSize}%</span>
          </div>
          <Slider
            value={[settings.subtitleSize]}
            onValueChange={(v) => handleChange('subtitleSize', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>

        {/* Tip Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Ukuran Tips</Label>
            <span className="text-xs font-medium">{settings.tipSize}%</span>
          </div>
          <Slider
            value={[settings.tipSize]}
            onValueChange={(v) => handleChange('tipSize', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>

        {/* Badge/Number Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Ukuran Badge</Label>
            <span className="text-xs font-medium">{settings.badgeSize}%</span>
          </div>
          <Slider
            value={[settings.badgeSize]}
            onValueChange={(v) => handleChange('badgeSize', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>

        {/* Shape Scale */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Skala Shape/Konten</Label>
            <span className="text-xs font-medium">{settings.shapeScale}%</span>
          </div>
          <Slider
            value={[settings.shapeScale]}
            onValueChange={(v) => handleChange('shapeScale', v)}
            min={70}
            max={130}
            step={5}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
