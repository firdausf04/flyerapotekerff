import { LayoutType, Topic, Palette } from '@/data/flyerData';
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
}

export const FlyerPreview = ({ layout, topic, palette, pharmacistName }: FlyerPreviewProps) => {
  const layoutComponents: Record<LayoutType, React.ReactNode> = {
    'modern-grid': <ModernGridLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'modern-card': <ModernCardLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'abstract-shape': <AbstractShapeLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'paper-note': <PaperNoteLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'neon-glow': <NeonGlowLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'minimalist': <MinimalistLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'comic-pop': <ComicPopLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'neo-brutalist': <NeoBrutalistLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'aurora-gradient': <AuroraGradientLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'split-screen': <SplitScreenLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'first-aid': <FirstAidLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'glassmorphism': <GlassmorphismLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'duotone': <DuotoneLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'claymorphism': <ClaymorphismLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'editorial': <EditorialLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'chat-bubble': <ChatBubbleLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'bento-grid': <BentoGridLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
    'medical-blueprint': <MedicalBlueprintLayout topic={topic} palette={palette} pharmacistName={pharmacistName} />,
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
