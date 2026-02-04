import { LayoutProps, getLayoutStyles, getContrastColor } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';
import { CheckCircle2 } from 'lucide-react';

// Wave path constants for reusability
const WAVE_PATHS = {
  header: "M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z",
  footer: "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"
};

// Calculate wave intensity from scale setting
const getWaveIntensity = (scalePercent: number) => {
  const rawScale = scalePercent / 100;
  return 0.6 + rawScale * 0.9; // Range: 1.05 to 1.95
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
  
  // === LAYOUT CALCULATIONS ===
  const headerWaveIntensity = getWaveIntensity(styleSettings.headerShapeScale ?? 100);
  const footerWaveIntensity = getWaveIntensity(styleSettings.footerShapeScale ?? 100);
  
  // Header dimensions - responsive to format
  const headerHeight = isPortrait ? 20 : 26;
  const headerWaveHeight = Math.round(48 * headerWaveIntensity);
  
  // Content margins - responsive spacing
  const contentTopMargin = isPortrait ? 24 : 28;
  const contentBottomPadding = isPortrait ? 14 : 12;
  
  // Footer dimensions
  const footerWaveHeight = Math.round(28 * footerWaveIntensity);
  const footerWaveOffset = Math.round(-22 * footerWaveIntensity);
  
  // Offset values from style settings
  const headerOffset = {
    x: styleSettings.headerShapeOffsetX ?? 0,
    y: styleSettings.headerShapeOffsetY ?? 0
  };
  const contentOffset = {
    x: styleSettings.contentShapeOffsetX ?? 0,
    y: styleSettings.contentShapeOffsetY ?? 0
  };
  const footerOffset = {
    x: styleSettings.footerShapeOffsetX ?? 0,
    y: styleSettings.footerShapeOffsetY ?? 0
  };
  
  // Split tips evenly between two cards
  const midpoint = Math.ceil(topic.tips.length / 2);
  const primaryTips = topic.tips.slice(0, midpoint);
  const secondaryTips = topic.tips.slice(midpoint);
  
  // Font size calculations with minimum readability
  const titleFontSize = Math.max(1.5, 1.75 * (styleSettings.titleSize / 100));
  const subtitleFontSize = Math.max(0.75, 0.875 * (styleSettings.subtitleSize / 100));
  const tipHeadingSize = Math.max(1, 1.125 * (styleSettings.tipSize / 100));
  const tipTextSize = Math.max(0.875, 1 * (styleSettings.tipSize / 100)); // Min 14px equivalent
  const tipBadgeSize = Math.max(0.625, 0.75 * (styleSettings.tipSize / 100));
  const footerTextSize = Math.max(0.625, 0.75 * (styleSettings.footerFontSize / 100));
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* ===== HEADER SECTION ===== */}
      <div 
        className="absolute top-0 left-0 w-full z-10"
        style={{ 
          backgroundColor: palette.primary,
          height: `${headerHeight}%`,
          transform: `translate(${headerOffset.x}px, ${headerOffset.y}px)`,
        }}
      >
        {/* Header Content */}
        <div 
          className="px-5 relative z-10 text-center flex flex-col items-center justify-center h-full"
          style={{ paddingTop: isPortrait ? '6%' : '2%' }}
        >
          {/* Badge/Label */}
          <div 
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-2"
            style={{ backgroundColor: `${palette.secondary}` }}
          >
            {showPharmacyLogo && pharmacyLogo ? (
              <img src={pharmacyLogo} alt="Logo" className="w-4 h-4 object-contain rounded-sm" />
            ) : (
              <span className="text-xs">💊</span>
            )}
            <span 
              className="text-[10px] font-bold uppercase tracking-wider"
              style={{ color: getContrastColor(palette.secondary) }}
            >
              {headerLabel}
            </span>
          </div>
          
          {/* Title */}
          <h1 
            className="font-black uppercase leading-tight tracking-tight"
            style={{ 
              color: getContrastColor(palette.primary), 
              fontSize: `${titleFontSize}rem`,
              textShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}
          >
            {topic.title}
          </h1>
          
          {/* Subtitle */}
          <p 
            className="font-semibold mt-1 opacity-90"
            style={{ 
              color: getContrastColor(palette.primary), 
              fontSize: `${subtitleFontSize}rem` 
            }}
          >
            {topic.subtitle}
          </p>
        </div>
        
        {/* Header Wave */}
        <svg 
          className="absolute bottom-0 left-0 w-full" 
          style={{ 
            fill: palette.background,
            height: `${headerWaveHeight}px`,
            transformOrigin: 'bottom center',
            transform: `scaleY(${headerWaveIntensity})`
          }} 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path d={WAVE_PATHS.header} />
        </svg>
      </div>

      {/* ===== CONTENT SECTION ===== */}
      <div 
        className="flex-1 relative z-0 flex flex-col gap-3 px-4"
        style={{ 
          marginTop: `${contentTopMargin}%`,
          paddingBottom: `${contentBottomPadding}%`
        }}
      >
        {/* Primary Tips Card */}
        <div 
          className="rounded-2xl p-4 shadow-sm relative overflow-hidden flex-1"
          style={{ 
            backgroundColor: '#ffffff',
            border: `2px solid ${palette.background}`,
            transform: `translate(${contentOffset.x}px, ${contentOffset.y}px)`
          }}
        >
          {/* Card Header */}
          <div className="flex items-center gap-3 relative z-10">
            <div 
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
              style={{ backgroundColor: palette.background }}
            >
              <span 
                className="text-xl"
                style={{ transform: `scale(${styleSettings.shapeScale / 100})` }}
              >
                {topic.icon}
              </span>
            </div>
            <div>
              <h3 
                className="font-bold uppercase tracking-wide"
                style={{ 
                  color: palette.primary, 
                  fontSize: `${tipHeadingSize}rem` 
                }}
              >
                Tips Utama
              </h3>
              <span 
                className="font-semibold inline-block px-2 py-0.5 rounded text-xs"
                style={{ 
                  backgroundColor: palette.background, 
                  color: palette.secondary, 
                  fontSize: `${tipBadgeSize}rem` 
                }}
              >
                Langkah penting
              </span>
            </div>
          </div>
          
          {/* Tips List */}
          <ul className="mt-3 space-y-2 relative z-10">
            {primaryTips.map((tip, index) => (
              <li 
                key={index} 
                className="flex gap-2 items-start"
                style={{ color: palette.primary }}
              >
                <CheckCircle2 
                  size={16} 
                  className="shrink-0 mt-0.5" 
                  style={{ color: palette.accent }} 
                />
                <span 
                  className="leading-snug font-medium"
                  style={{ fontSize: `${tipTextSize}rem` }}
                >
                  {tip}
                </span>
              </li>
            ))}
          </ul>
          
          {/* Decorative Element */}
          <div 
            className="absolute -right-6 -bottom-6 w-20 h-20 rounded-full opacity-40"
            style={{ backgroundColor: palette.background }}
          />
        </div>

        {/* Secondary Tips Card */}
        <div 
          className="rounded-2xl p-4 shadow-lg relative overflow-hidden flex-1"
          style={{ 
            backgroundColor: palette.secondary,
            transform: `translate(${contentOffset.x}px, ${contentOffset.y}px)`
          }}
        >
          {/* Card Header - Reversed */}
          <div className="flex items-center gap-3 relative z-10 flex-row-reverse text-right">
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm">
              <span className="text-xl">{topic.icon}</span>
            </div>
            <div>
              <h3 
                className="font-bold uppercase tracking-wide"
                style={{ 
                  color: getContrastColor(palette.secondary),
                  fontSize: `${tipHeadingSize}rem` 
                }}
              >
                {secondColumnTitle}
              </h3>
              <span 
                className="font-semibold inline-block px-2 py-0.5 rounded text-xs"
                style={{ 
                  backgroundColor: palette.accent, 
                  color: getContrastColor(palette.accent), 
                  fontSize: `${tipBadgeSize}rem` 
                }}
              >
                {secondColumnSubtitle}
              </span>
            </div>
          </div>
          
          {/* Tips List - Right Aligned */}
          <ul className="mt-3 space-y-2 relative z-10 text-right">
            {secondaryTips.map((tip, index) => (
              <li 
                key={index} 
                className="flex gap-2 items-start justify-end"
                style={{ color: getContrastColor(palette.secondary) }}
              >
                <span 
                  className="leading-snug font-medium"
                  style={{ fontSize: `${tipTextSize}rem` }}
                >
                  {tip}
                </span>
                <div className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center mt-0.5 shrink-0">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
              </li>
            ))}
          </ul>
          
          {/* Decorative Element */}
          <div className="absolute -left-6 -top-6 w-20 h-20 bg-white rounded-full opacity-10" />
        </div>
      </div>

      {/* ===== FOOTER SECTION ===== */}
      <div 
        className="relative"
        style={{ 
          backgroundColor: palette.primary,
          transform: `translate(${footerOffset.x}px, ${footerOffset.y}px)`,
          marginTop: '-4%'
        }}
      >
        {/* Footer Wave */}
        <svg 
          className="absolute left-0 w-full" 
          style={{ 
            fill: palette.primary,
            height: `${footerWaveHeight}px`,
            top: `${footerWaveOffset}px`,
            transformOrigin: 'top center',
            transform: `scaleY(${footerWaveIntensity})`
          }} 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path d={WAVE_PATHS.footer} />
        </svg>
        
        {/* Footer Content */}
        <div 
          className="py-3 px-4 text-center relative z-10"
          style={{ paddingBottom: isPortrait ? '6%' : '3%' }}
        >
          <p 
            className="text-xs font-semibold italic opacity-90"
            style={{ color: getContrastColor(palette.primary) }}
          >
            "Konsultasikan dengan apoteker untuk informasi lengkap"
          </p>
          <p 
            className="font-bold uppercase mt-1 tracking-widest"
            style={{ 
              color: palette.accent, 
              fontSize: `${footerTextSize}rem` 
            }}
          >
            {showProfession && `${professionTitle} • `}{pharmacistName}
          </p>
        </div>
      </div>
    </div>
  );
};
