import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

// Helper function to get contrast color
const getContrastColor = (hexColor: string): string => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1a1a2e' : '#ffffff';
};

export const ClassicSplitLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed', secondColumnTitle = 'Perlu Diperhatikan', secondColumnSubtitle = 'Hal Penting' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // Split tips for two columns
  const halfIndex = Math.ceil(topic.tips.length / 2);
  const leftTips = topic.tips.slice(0, halfIndex);
  const rightTips = topic.tips.slice(halfIndex);
  
  const sections = [
    { 
      title: 'Langkah Tepat', 
      guidelineTitle: '✓',
      guidelineText: 'Yang Harus Dilakukan',
      tips: leftTips,
      isLeft: true
    },
    { 
      title: secondColumnTitle, 
      guidelineTitle: '!',
      guidelineText: secondColumnSubtitle,
      tips: rightTips,
      isLeft: false
    }
  ];
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ backgroundColor: palette.accent }}
    >
      {/* Header */}
      <div 
        className="text-center border-b-4 py-3 px-4"
        style={{ 
          borderColor: palette.accent,
          paddingTop: isPortrait ? '10%' : '3%'
        }}
      >
        <span 
          className="px-3 py-1 rounded-full text-xs font-bold uppercase"
          style={{ 
            backgroundColor: palette.background, 
            color: getContrastColor(palette.background) 
          }}
        >
          💊 Edukasi Farmasi
        </span>
        <h1 
          className="font-extrabold leading-tight uppercase mt-2"
          style={{ 
            color: palette.primary, 
            fontSize: `${2.25 * (styleSettings.titleSize / 100)}rem` 
          }}
        >
          {topic.title}
        </h1>
        <p 
          className="font-bold"
          style={{ 
            color: getContrastColor(palette.accent), 
            fontSize: `${1.1 * (styleSettings.subtitleSize / 100)}rem` 
          }}
        >
          {topic.subtitle}
        </p>
      </div>

      {/* Two Column Content */}
      <div className="flex-1 grid grid-cols-2 gap-1 p-1">
        {sections.map((section, idx) => (
          <div 
            key={idx} 
            className={`flex flex-col h-full p-3 relative overflow-hidden ${
              idx === 0 ? 'rounded-tl-xl rounded-bl-xl' : 'rounded-tr-xl rounded-br-xl'
            }`}
            style={{ 
              backgroundColor: idx === 0 ? palette.secondary : palette.background, 
              color: idx === 0 ? '#FFFFFF' : palette.text 
            }}
          >
            {/* Section Title */}
            <h2 
              className="font-bold uppercase mb-2 relative z-10"
              style={{ fontSize: `${1.25 * (styleSettings.tipSize / 100)}rem` }}
            >
              {section.title}
            </h2>
            
            {/* Background Icon */}
            <div 
              className="absolute bottom-[-10px] right-[-10px] opacity-20 pointer-events-none text-6xl"
              style={{ 
                width: `${8 * (styleSettings.shapeScale / 100)}rem`, 
                height: `${8 * (styleSettings.shapeScale / 100)}rem`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {topic.icon}
            </div>
            
            {/* Guideline Box */}
            <div 
              className="p-2 rounded mb-2 relative z-10 font-bold shadow-sm bg-white/90 text-black"
              style={{ fontSize: `${0.9 * (styleSettings.tipSize / 100)}rem` }}
            >
              {section.guidelineTitle} {section.guidelineText}
            </div>
            
            {/* Tips List */}
            <ul 
              className="list-disc ml-4 font-semibold relative z-10 space-y-1"
              style={{ fontSize: `${0.9 * (styleSettings.tipSize / 100)}rem` }}
            >
              {section.tips.map((tip, i) => (
                <li key={i} className="leading-snug">{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="text-center font-black uppercase py-2 px-4"
        style={{ 
          backgroundColor: palette.primary, 
          color: palette.background, 
          fontSize: `${0.9 * (styleSettings.footerFontSize / 100)}rem`,
          paddingBottom: isPortrait ? '10%' : '2%'
        }}
      >
        {showProfession ? `${professionTitle} • ` : ''}{pharmacistName}
      </div>
    </div>
  );
};
