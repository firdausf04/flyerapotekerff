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

export const GeometricLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed', secondColumnTitle = 'Perhatikan', secondColumnSubtitle = 'Hal Penting' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // Split tips for two cards
  const halfIndex = Math.ceil(topic.tips.length / 2);
  const leftTips = topic.tips.slice(0, halfIndex);
  const rightTips = topic.tips.slice(halfIndex);
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* Angled Header */}
      <div 
        className="absolute top-0 left-0 w-full flex items-center justify-center p-4 text-center z-10"
        style={{ 
          backgroundColor: palette.primary, 
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
          height: isPortrait ? '18%' : '22%'
        }}
      >
        <div className="relative z-10">
          <div className="flex justify-center gap-2 mb-1">
            <span 
              className="px-2 py-0.5 text-[8px] font-black uppercase tracking-widest rounded-sm"
              style={{ 
                backgroundColor: palette.accent, 
                color: getContrastColor(palette.accent) 
              }}
            >
              💊 Peringatan Medis
            </span>
          </div>
          <h1 
            className="font-black uppercase leading-none tracking-tight"
            style={{ 
              color: getContrastColor(palette.primary), 
              fontSize: `${1.875 * (styleSettings.titleSize / 100)}rem` 
            }}
          >
            {topic.title}
          </h1>
          <h2 
            className="font-bold uppercase tracking-wide mt-1"
            style={{ 
              color: palette.secondary, 
              fontSize: `${0.875 * (styleSettings.subtitleSize / 100)}rem` 
            }}
          >
            {topic.subtitle}
          </h2>
        </div>
        
        {/* Decorative corner */}
        <div 
          className="absolute right-0 top-0 w-20 h-20 border-r-4 border-t-4 opacity-20 rounded-tr-3xl"
          style={{ borderColor: palette.secondary }}
        />
      </div>

      {/* Content Cards */}
      <div 
        className="flex-1 relative z-0 flex flex-col gap-3 px-4"
        style={{ 
          marginTop: isPortrait ? '22%' : '26%',
          paddingBottom: isPortrait ? '2%' : '2%'
        }}
      >
        {/* Left Card - White */}
        <div 
          className="p-4 shadow-lg relative border-l-8 rounded-r-xl flex-1 flex flex-col justify-center"
          style={{ 
            backgroundColor: '#FFFFFF', 
            borderColor: palette.accent 
          }}
        >
          {/* Floating Icon */}
          <div 
            className="absolute -top-5 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md border-4"
            style={{ borderColor: palette.background }}
          >
            <span 
              className="text-xl"
              style={{ transform: `scale(${styleSettings.shapeScale / 100})` }}
            >
              {topic.icon}
            </span>
          </div>
          
          <h3 
            className="font-black uppercase mb-1 mt-1"
            style={{ 
              color: palette.primary, 
              fontSize: `${1.25 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            Tips Utama
          </h3>
          <p 
            className="font-black mb-2 border-b border-gray-200 pb-2 leading-tight"
            style={{ 
              color: palette.accent, 
              fontSize: `${1 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            Yang Harus Dilakukan
          </p>
          <ul 
            className="font-semibold space-y-1"
            style={{ 
              color: palette.primary, 
              fontSize: `${0.875 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            {leftTips.map((tip, i) => (
              <li key={i} className="flex gap-2 items-start">
                <div 
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: palette.primary }}
                />
                <span className="leading-snug">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Card - Primary color */}
        <div 
          className="p-4 shadow-lg relative border-r-8 rounded-l-xl ml-8 flex-1 flex flex-col justify-center"
          style={{ 
            backgroundColor: palette.primary, 
            borderColor: palette.secondary 
          }}
        >
          {/* Floating Icon */}
          <div 
            className="absolute -top-5 left-4 w-12 h-12 rounded-full flex items-center justify-center shadow-md border-4"
            style={{ 
              backgroundColor: palette.primary, 
              borderColor: palette.secondary 
            }}
          >
            <span className="text-xl">{topic.icon}</span>
          </div>
          
          <h3 
            className="font-black uppercase mb-1 mt-1 text-right"
            style={{ 
              color: palette.secondary, 
              fontSize: `${1.25 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            {secondColumnTitle}
          </h3>
          <p 
            className="font-black mb-2 border-b border-white/20 pb-2 text-right leading-tight"
            style={{ 
              color: getContrastColor(palette.primary), 
              fontSize: `${1 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            {secondColumnSubtitle}
          </p>
          <ul 
            className="font-semibold space-y-1 text-right"
            style={{ 
              color: getContrastColor(palette.primary), 
              fontSize: `${0.875 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            {rightTips.map((tip, i) => (
              <li key={i} className="flex gap-2 justify-end items-start">
                <span className="leading-snug">{tip}</span>
                <div 
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: palette.secondary }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div 
        className="p-3 flex justify-between items-center"
        style={{ 
          backgroundColor: palette.accent, 
          color: getContrastColor(palette.accent),
          paddingBottom: isPortrait ? '10%' : '3%'
        }}
      >
        <div 
          className="text-[10px] font-black uppercase max-w-[70%] leading-tight"
        >
          Konsultasikan dengan apoteker untuk informasi lengkap
        </div>
        <div className="text-[10px] font-bold uppercase text-right opacity-80">
          {showProfession ? `${professionTitle} • ` : ''}{pharmacistName}
        </div>
      </div>
    </div>
  );
};
