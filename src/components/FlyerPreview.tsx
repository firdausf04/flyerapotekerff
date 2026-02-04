import { LayoutType, Topic, Palette, OutputFormatType, outputFormats } from '@/data/flyerData';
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
import { DoDontLayout } from './layouts/DoDontLayout';
import { ProblemSolutionLayout } from './layouts/ProblemSolutionLayout';
import { IconMatrixLayout } from './layouts/IconMatrixLayout';
import { TimelineLayout } from './layouts/TimelineLayout';
import { QACardLayout } from './layouts/QACardLayout';
import { ComparisonCardLayout } from './layouts/ComparisonCardLayout';
import { CorporateCleanLayout } from './layouts/CorporateCleanLayout';
import { GradientMeshLayout } from './layouts/GradientMeshLayout';
import { ConsultationSplitLayout } from './layouts/ConsultationSplitLayout';
import { OrganicWaveLayout } from './layouts/OrganicWaveLayout';
import { ClassicSplitLayout } from './layouts/ClassicSplitLayout';
import { GeometricLayout } from './layouts/GeometricLayout';
import { ComparisonBoldLayout } from './layouts/ComparisonBoldLayout';

interface FlyerPreviewProps {
  layout: LayoutType;
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
  headerLabel?: string;
  pharmacyLogo?: string | null;
  showPharmacyLogo?: boolean;
  professionTitle?: string;
  showProfession?: boolean;
  styleSettings?: StyleSettings;
  format?: OutputFormatType;
  secondColumnTitle?: string;
  secondColumnSubtitle?: string;
}

export const FlyerPreview = ({ 
  layout, 
  topic, 
  palette, 
  pharmacistName, 
  headerLabel = 'Info Kesehatan',
  pharmacyLogo = null,
  showPharmacyLogo = true,
  professionTitle = 'Apoteker',
  showProfession = true,
  styleSettings = defaultStyleSettings,
  format = 'instagram-feed',
  secondColumnTitle = 'Perhatikan',
  secondColumnSubtitle = 'Hal penting'
}: FlyerPreviewProps) => {
  const formatConfig = outputFormats.find(f => f.id === format) || outputFormats[0];
  const isPortrait = format === 'tiktok-story';
  
  const previewWidth = isPortrait ? 338 : 600;
  const previewHeight = isPortrait ? 600 : 600;

  const layoutComponents: Record<LayoutType, React.ReactNode> = {
    'modern-grid': <ModernGridLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'modern-card': <ModernCardLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'abstract-shape': <AbstractShapeLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'paper-note': <PaperNoteLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'neon-glow': <NeonGlowLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'minimalist': <MinimalistLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'comic-pop': <ComicPopLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'neo-brutalist': <NeoBrutalistLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'aurora-gradient': <AuroraGradientLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'split-screen': <SplitScreenLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'first-aid': <FirstAidLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'glassmorphism': <GlassmorphismLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'duotone': <DuotoneLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'claymorphism': <ClaymorphismLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'editorial': <EditorialLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'chat-bubble': <ChatBubbleLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'bento-grid': <BentoGridLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'medical-blueprint': <MedicalBlueprintLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'do-dont': <DoDontLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} secondColumnTitle={secondColumnTitle} />,
    'problem-solution': <ProblemSolutionLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'icon-matrix': <IconMatrixLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'timeline': <TimelineLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'qa-card': <QACardLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'comparison-card': <ComparisonCardLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'corporate-clean': <CorporateCleanLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'gradient-mesh': <GradientMeshLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'consultation-split': <ConsultationSplitLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} />,
    'organic-wave': <OrganicWaveLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} secondColumnTitle={secondColumnTitle} secondColumnSubtitle={secondColumnSubtitle} />,
    'classic-split': <ClassicSplitLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} secondColumnTitle={secondColumnTitle} secondColumnSubtitle={secondColumnSubtitle} />,
    'geometric': <GeometricLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} secondColumnTitle={secondColumnTitle} secondColumnSubtitle={secondColumnSubtitle} />,
    'comparison-bold': <ComparisonBoldLayout topic={topic} palette={palette} pharmacistName={pharmacistName} headerLabel={headerLabel} pharmacyLogo={pharmacyLogo} showPharmacyLogo={showPharmacyLogo} professionTitle={professionTitle} showProfession={showProfession} styleSettings={styleSettings} format={format} secondColumnTitle={secondColumnTitle} secondColumnSubtitle={secondColumnSubtitle} />,
  };
  return (
    <div 
      id="flyer-preview"
      className="rounded-xl overflow-hidden shadow-soft animate-scale-in"
      style={{ 
        width: `${previewWidth}px`, 
        height: `${previewHeight}px`, 
        minWidth: `${previewWidth}px`,
        minHeight: `${previewHeight}px`,
        aspectRatio: isPortrait ? '9/16' : '1/1',
      }}
    >
      {layoutComponents[layout]}
    </div>
  );
};
