import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';
import { CheckCircle2 } from 'lucide-react';

// Helper function to get contrast color
const getContrastColor = (hexColor: string): string => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1a1a2e' : '#ffffff';
};

export const OrganicWaveLayout = ({ 
  topic, 
  palette, 
  pharmacistName, 
  headerLabel = 'Info Kesehatan', 
  pharmacyLogo, 
  showPharmacyLogo = true, 
  professionTitle = 'Apoteker', 
  showProfession = true, 
  styleSettings = defaultStyleSettings, 
  format = 'instagram-feed', 
  secondColumnTitle = 'Perhatikan', 
  secondColumnSubtitle = 'Hal penting' 
}: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // Wave scaling - more noticeable effect
  const rawWaveScale = (styleSettings.headerShapeScale ?? 100) / 100;
  const waveIntensity = 0.6 + rawWaveScale * 0.9; // 1.05 .. 1.95

  const baseHeaderHeight = isPortrait ? 22 : 28;
  const headerHeightPercent = baseHeaderHeight;

  const baseWaveHeight = 56;
  const waveHeight = Math.round(baseWaveHeight * waveIntensity);

  const baseContentMargin = isPortrait ? 26 : 30;
  const contentMarginPercent = baseContentMargin + (waveIntensity - 1) * 4;

  // Footer wave scaling
  const footerScale = (styleSettings.footerShapeScale ?? 100) / 100;
  const footerWaveIntensity = 0.6 + footerScale * 0.9;
  const footerWaveHeight = Math.round(32 * footerWaveIntensity);
  const footerWaveTop = Math.round(-26 * footerWaveIntensity);
  
  // Offset values for each section
  const headerOffsetX = styleSettings.headerShapeOffsetX ?? 0;
  const headerOffsetY = styleSettings.headerShapeOffsetY ?? 0;
  const contentOffsetX = styleSettings.contentShapeOffsetX ?? 0;
  const contentOffsetY = styleSettings.contentShapeOffsetY ?? 0;
  const footerOffsetX = styleSettings.footerShapeOffsetX ?? 0;
  const footerOffsetY = styleSettings.footerShapeOffsetY ?? 0;
  
  // Split tips for two cards
  const halfIndex = Math.ceil(topic.tips.length / 2);
  const leftTips = topic.tips.slice(0, halfIndex);
  const rightTips = topic.tips.slice(halfIndex);
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* Wave Header - ENTIRE SECTION moves with offset */}
      <div 
        className="absolute top-0 left-0 w-full z-10"
        style={{ 
          backgroundColor: palette.primary,
          height: `${headerHeightPercent}%`,
          transform: `translate(${headerOffsetX}px, ${headerOffsetY}px)`,
        }}
      >
        <div 
          className="p-4 relative z-10 text-center"
          style={{ paddingTop: isPortrait ? '8%' : '4%' }}
        >
          <div 
            className="inline-block px-3 py-1 rounded-full mb-2"
            style={{ backgroundColor: palette.secondary }}
          >
            <p 
              className="text-[10px] font-bold uppercase tracking-widest"
              style={{ color: getContrastColor(palette.secondary) }}
            >
              💊 Info Farmasi
            </p>
          </div>
          <h1 
            className="font-black uppercase leading-none"
            style={{ 
              color: getContrastColor(palette.primary), 
              fontSize: `${1.875 * (styleSettings.titleSize / 100)}rem` 
            }}
          >
            {topic.title}
          </h1>
          <p 
            className="font-bold mt-1"
            style={{ 
              color: palette.background, 
              fontSize: `${0.875 * (styleSettings.subtitleSize / 100)}rem` 
            }}
          >
            {topic.subtitle}
          </p>
        </div>
        
        {/* Wave SVG bottom - scales with header */}
        <svg 
          className="absolute bottom-0 left-0 w-full fill-current" 
          style={{ 
            color: palette.background,
            height: `${waveHeight}px`,
            transformOrigin: 'bottom center',
            transform: `scaleY(${waveIntensity})`
          }} 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"></path>
        </svg>
      </div>

      {/* Content Cards - CARD CONTAINERS move with offset */}
      <div 
        className="flex-1 relative z-0 flex flex-col gap-3 px-4"
        style={{ 
          marginTop: `${contentMarginPercent}%`,
          paddingBottom: isPortrait ? '18%' : '16%'
        }}
      >
        {/* Left Card - White - MOVES WITH CONTENT OFFSET */}
        <div 
          className="bg-white rounded-[1.5rem] p-4 shadow-sm border-2 relative overflow-hidden flex-1"
          style={{ 
            borderColor: palette.background,
            transform: `translate(${contentOffsetX}px, ${contentOffsetY}px)`
          }}
        >
          <div className="flex items-start gap-3 relative z-10">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: palette.background }}
            >
              <span 
                className="text-2xl"
                style={{ transform: `scale(${styleSettings.shapeScale / 100})` }}
              >
                {topic.icon}
              </span>
            </div>
            <div>
              <h3 
                className="font-black uppercase"
                style={{ 
                  color: palette.primary, 
                  fontSize: `${1.25 * (styleSettings.tipSize / 100)}rem` 
                }}
              >
                Tips Utama
              </h3>
              <p 
                className="font-bold inline-block px-2 py-0.5 rounded mt-1"
                style={{ 
                  backgroundColor: palette.background, 
                  color: palette.secondary, 
                  fontSize: `${0.75 * (styleSettings.tipSize / 100)}rem` 
                }}
              >
                Langkah penting
              </p>
            </div>
          </div>
          
          <div className="mt-3 relative z-10">
            <ul className="font-medium space-y-1.5">
              {leftTips.map((tip, index) => (
                <li 
                  key={index} 
                  className="flex gap-2 items-start"
                  style={{ 
                    color: palette.primary, 
                    fontSize: `${0.875 * (styleSettings.tipSize / 100)}rem` 
                  }}
                >
                  <CheckCircle2 size={14} className="shrink-0 mt-0.5" style={{ color: palette.accent }} />
                  <span className="leading-snug">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Decorative circle - static, doesn't move */}
          <div 
            className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full opacity-50"
            style={{ backgroundColor: palette.background }}
          />
        </div>

        {/* Right Card - Secondary color - MOVES WITH CONTENT OFFSET */}
        <div 
          className="rounded-[1.5rem] p-4 shadow-lg relative overflow-hidden flex-1"
          style={{ 
            backgroundColor: palette.secondary, 
            color: getContrastColor(palette.secondary),
            transform: `translate(${contentOffsetX}px, ${contentOffsetY}px)`
          }}
        >
          <div className="flex items-start gap-3 relative z-10 flex-row-reverse text-right">
            <div 
              className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm"
            >
              <span className="text-2xl">{topic.icon}</span>
            </div>
            <div>
              <h3 
                className="font-black uppercase"
                style={{ fontSize: `${1.25 * (styleSettings.tipSize / 100)}rem` }}
              >
                {secondColumnTitle}
              </h3>
              <p 
                className="font-bold inline-block px-2 py-0.5 rounded mt-1"
                style={{ 
                  backgroundColor: palette.accent, 
                  color: getContrastColor(palette.accent), 
                  fontSize: `${0.75 * (styleSettings.tipSize / 100)}rem` 
                }}
              >
                {secondColumnSubtitle}
              </p>
            </div>
          </div>
          
          <div className="mt-3 relative z-10">
            <ul 
              className="font-medium space-y-1.5 text-right"
              style={{ 
                color: getContrastColor(palette.secondary), 
                fontSize: `${0.875 * (styleSettings.tipSize / 100)}rem` 
              }}
            >
              {rightTips.map((tip, index) => (
                <li key={index} className="flex gap-2 items-start justify-end">
                  <span className="leading-snug">{tip}</span>
                  <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center mt-0.5 shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Decorative circle - static */}
          <div className="absolute -left-8 -top-8 w-24 h-24 bg-white rounded-full opacity-10" />
        </div>
      </div>

      {/* Wave Footer - ENTIRE SECTION moves with offset */}
      <div 
        className="relative mt-auto"
        style={{ 
          backgroundColor: palette.primary,
          transform: `translate(${footerOffsetX}px, ${footerOffsetY}px)`
        }}
      >
        {/* Wave SVG top - scales with footer */}
        <svg 
          className="absolute left-0 w-full fill-current" 
          style={{ 
            color: palette.primary,
            height: `${footerWaveHeight}px`,
            top: `${footerWaveTop}px`,
            transformOrigin: 'top center',
            transform: `scaleY(${footerWaveIntensity})`
          }} 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"></path>
        </svg>
        
        <div 
          className="p-3 text-center relative z-10"
          style={{ paddingBottom: isPortrait ? '4%' : '1%' }}
        >
          <p 
            className="text-xs font-bold italic"
            style={{ color: getContrastColor(palette.primary) }}
          >
            "Konsultasikan dengan apoteker untuk informasi lengkap"
          </p>
          <p 
            className="font-black uppercase mt-1 tracking-widest"
            style={{ 
              color: palette.accent, 
              fontSize: `${0.625 * (styleSettings.footerFontSize / 100)}rem` 
            }}
          >
            {showProfession ? `${professionTitle} • ` : ''}{pharmacistName}
          </p>
        </div>
      </div>
    </div>
  );
};
