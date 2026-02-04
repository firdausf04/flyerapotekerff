import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Settings2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export interface StyleSettings {
  titleSize: number;
  subtitleSize: number;
  tipSize: number;
  badgeSize: number;
  shapeScale: number;
  headerFontSize: number;
  headerShapeScale: number;
  headerShapeOffsetX: number;
  headerShapeOffsetY: number;
  contentShapeOffsetX: number;
  contentShapeOffsetY: number;
  footerFontSize: number;
  footerShapeScale: number;
  footerShapeOffsetX: number;
  footerShapeOffsetY: number;
}

export const defaultStyleSettings: StyleSettings = {
  titleSize: 100,
  subtitleSize: 100,
  tipSize: 100,
  badgeSize: 100,
  shapeScale: 100,
  headerFontSize: 100,
  headerShapeScale: 100,
  headerShapeOffsetX: 0,
  headerShapeOffsetY: 0,
  contentShapeOffsetX: 0,
  contentShapeOffsetY: 0,
  footerFontSize: 100,
  footerShapeScale: 100,
  footerShapeOffsetX: 0,
  footerShapeOffsetY: 0,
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

      {/* Header Section */}
      <div className="space-y-3">
        <Label className="text-xs font-medium text-primary">Header</Label>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Ukuran Font</Label>
            <span className="text-xs font-medium">{settings.headerFontSize}%</span>
          </div>
          <Slider
            value={[settings.headerFontSize]}
            onValueChange={(v) => handleChange('headerFontSize', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Skala Shape</Label>
            <span className="text-xs font-medium">{settings.headerShapeScale}%</span>
          </div>
          <Slider
            value={[settings.headerShapeScale]}
            onValueChange={(v) => handleChange('headerShapeScale', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Geser Shape X</Label>
            <span className="text-xs font-medium">{settings.headerShapeOffsetX}px</span>
          </div>
          <Slider
            value={[settings.headerShapeOffsetX]}
            onValueChange={(v) => handleChange('headerShapeOffsetX', v)}
            min={-50}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Geser Shape Y</Label>
            <span className="text-xs font-medium">{settings.headerShapeOffsetY}px</span>
          </div>
          <Slider
            value={[settings.headerShapeOffsetY]}
            onValueChange={(v) => handleChange('headerShapeOffsetY', v)}
            min={-50}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
      </div>

      <Separator className="my-2" />

      {/* Content Section */}
      <div className="space-y-3">
        <Label className="text-xs font-medium text-primary">Konten</Label>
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
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Geser Shape X</Label>
            <span className="text-xs font-medium">{settings.contentShapeOffsetX}px</span>
          </div>
          <Slider
            value={[settings.contentShapeOffsetX]}
            onValueChange={(v) => handleChange('contentShapeOffsetX', v)}
            min={-50}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Geser Shape Y</Label>
            <span className="text-xs font-medium">{settings.contentShapeOffsetY}px</span>
          </div>
          <Slider
            value={[settings.contentShapeOffsetY]}
            onValueChange={(v) => handleChange('contentShapeOffsetY', v)}
            min={-60}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
      </div>

      <Separator className="my-2" />

      {/* Footer Section */}
      <div className="space-y-3">
        <Label className="text-xs font-medium text-primary">Footer</Label>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Ukuran Font</Label>
            <span className="text-xs font-medium">{settings.footerFontSize}%</span>
          </div>
          <Slider
            value={[settings.footerFontSize]}
            onValueChange={(v) => handleChange('footerFontSize', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Skala Shape</Label>
            <span className="text-xs font-medium">{settings.footerShapeScale}%</span>
          </div>
          <Slider
            value={[settings.footerShapeScale]}
            onValueChange={(v) => handleChange('footerShapeScale', v)}
            min={50}
            max={150}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Geser Shape X</Label>
            <span className="text-xs font-medium">{settings.footerShapeOffsetX}px</span>
          </div>
          <Slider
            value={[settings.footerShapeOffsetX]}
            onValueChange={(v) => handleChange('footerShapeOffsetX', v)}
            min={-50}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Geser Shape Y</Label>
            <span className="text-xs font-medium">{settings.footerShapeOffsetY}px</span>
          </div>
          <Slider
            value={[settings.footerShapeOffsetY]}
            onValueChange={(v) => handleChange('footerShapeOffsetY', v)}
            min={-50}
            max={50}
            step={5}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
