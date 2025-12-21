import { LayoutType, Topic, Palette } from '@/data/flyerData';
import { StyleSettings, defaultStyleSettings } from './StyleEditor';
import { ModernGridLayout } from './layouts/ModernGridLayout';
import { ModernCardLayout } from './layouts/ModernCardLayout';
import { AbstractShapeLayout } from './layouts/AbstractShapeLayout';
import { PaperNoteLayout } from './layouts/PaperNoteLayout';
import { NeonGlowLayout } from './layouts/NeonGlowLayout';
import { MinimalistLayout } from './layouts/MinimalistLayout';
import { ComicPopLayout } from './layouts/ComicPopLayout';
import { NeoBrutalistLayout } from './layouts/NeoBrutalistLayout';
import { AuroraGradientLayout } from './layouts/AuroraGradientLayout';
import { SplitScreenLayout } from './layouts/SplitScreenLayout';
import { FirstAidLayout } from './layouts/FirstAidLayout';
import { GlassmorphismLayout } from './layouts/GlassmorphismLayout';
import { DuotoneLayout } from './layouts/DuotoneLayout';
import { ClaymorphismLayout } from './layouts/ClaymorphismLayout';
import { EditorialLayout } from './layouts/EditorialLayout';
import { ChatBubbleLayout } from './layouts/ChatBubbleLayout';
import { BentoGridLayout } from './layouts/BentoGridLayout';
import { MedicalBlueprintLayout } from './layouts/MedicalBlueprintLayout';

interface FlyerPreviewProps {
  layout: LayoutType;
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
  styleSettings?: StyleSettings;
}

export const FlyerPreview = ({ 
  layout, 
  topic, 
  palette, 
  pharmacistName, 
  styleSettings = defaultStyleSettings 
}: FlyerPreviewProps) => {
  const layoutComponents: Record<LayoutType, React.ReactNode> = {
    'modern-grid': <ModernGridLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'modern-card': <ModernCardLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'abstract-shape': <AbstractShapeLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'paper-note': <PaperNoteLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'neon-glow': <NeonGlowLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'minimalist': <MinimalistLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'comic-pop': <ComicPopLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'neo-brutalist': <NeoBrutalistLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'aurora-gradient': <AuroraGradientLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'split-screen': <SplitScreenLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'first-aid': <FirstAidLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'glassmorphism': <GlassmorphismLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'duotone': <DuotoneLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'claymorphism': <ClaymorphismLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'editorial': <EditorialLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'chat-bubble': <ChatBubbleLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'bento-grid': <BentoGridLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
    'medical-blueprint': <MedicalBlueprintLayout topic={topic} palette={palette} pharmacistName={pharmacistName} styleSettings={styleSettings} />,
  };

  return (
    <div 
      id="flyer-preview"
      className="aspect-square rounded-xl overflow-hidden shadow-soft animate-scale-in"
      style={{ 
        width: '600px', 
        height: '600px', 
        minWidth: '600px',
        minHeight: '600px',
      }}
    >
      {layoutComponents[layout]}
    </div>
  );
};
