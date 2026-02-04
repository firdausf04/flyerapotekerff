import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const MinimalistLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  const renderPharmacyLogo = () => {
    if (!showPharmacyLogo) return null;
    if (pharmacyLogo) {
      return (
        <img 
          src={pharmacyLogo} 
          alt="Logo Apotek" 
          className="rounded-full object-cover"
          style={{ 
            ...styles.footerIcon,
            boxShadow: `0 0 0 2px ${palette.primary}30`
          }}
        />
      );
    }
    return (
      <div 
        className="rounded-full flex items-center justify-center"
        style={{ 
          background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
          ...styles.footerIcon 
        }}
      >
        <span style={{ filter: 'brightness(10)' }}>💊</span>
      </div>
    );
  };
  
  return (
    <div 
      className="w-full h-full flex flex-col relative"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        padding: isPortrait ? '6%' : '5%',
        paddingTop: isPortrait ? '10%' : '5%',
        paddingBottom: isPortrait ? '14%' : '5%',
      }}
    >
      {/* Subtle corner accent */}
      <div 
        className="absolute top-0 right-0 w-32 h-32"
        style={{ 
          background: `linear-gradient(225deg, ${palette.primary}10 0%, transparent 60%)`,
        }}
      />

      {/* Header with modern icon treatment */}
      <div className="flex items-start gap-4 mb-5" style={styles.headerShape}>
        <div 
          className="rounded-3xl flex items-center justify-center flex-shrink-0"
          style={{ 
            background: `linear-gradient(135deg, ${palette.primary}15, ${palette.secondary}15)`,
            border: `2px solid ${palette.primary}20`,
            ...styles.headerIcon 
          }}
        >
          {topic.icon}
        </div>
        <div className="flex-1">
          <p 
            className="font-semibold uppercase tracking-widest mb-1"
            style={{ color: palette.primary, fontSize: `${0.65 * (styleSettings.subtitleSize / 100)}rem` }}
          >
            {headerLabel}
          </p>
          <h1 
            className="font-extrabold tracking-tight leading-tight"
            style={{ color: palette.text, ...styles.title }}
          >
            {topic.title}
          </h1>
          <p className="opacity-50 mt-1" style={styles.subtitle}>{topic.subtitle}</p>
        </div>
      </div>

      {/* Elegant divider with gradient */}
      <div className="flex items-center gap-3 mb-5">
        <div 
          className="flex-1 h-px"
          style={{ background: `linear-gradient(90deg, ${palette.primary}40, transparent)` }}
        />
        <div 
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: palette.primary }}
        />
        <div 
          className="flex-1 h-px"
          style={{ background: `linear-gradient(270deg, ${palette.secondary}40, transparent)` }}
        />
      </div>

      {/* Tips - Refined list with hover states */}
      <div className="flex-1 flex flex-col gap-3">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 flex items-start gap-4 group"
            style={{ transform: `scale(${styles.shapeScale})`, transformOrigin: 'left center' }}
          >
            <div className="flex flex-col items-center gap-1 pt-1">
              <span 
                className="font-black"
                style={{ 
                  color: palette.primary, 
                  fontSize: `${1.25 * (styleSettings.subtitleSize / 100)}rem`,
                  lineHeight: 1
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              {index < topic.tips.length - 1 && (
                <div 
                  className="w-px flex-1 opacity-30"
                  style={{ backgroundColor: palette.primary }}
                />
              )}
            </div>
            <div className="flex-1 pb-2">
              <p className="leading-relaxed" style={styles.tip}>{tip}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer - Clean and professional */}
      <div 
        className="mt-4 pt-4 flex items-center gap-3"
        style={{ 
          borderTop: `1px solid ${palette.primary}15`,
          ...styles.footerShape 
        }}
      >
        {renderPharmacyLogo()}
        <div className="flex-1">
          {showProfession && (
            <p className="opacity-40 font-medium" style={styles.footerText}>
              {professionTitle}
            </p>
          )}
          <p 
            className="font-bold"
            style={{ color: palette.primary, ...styles.footerTextLg }}
          >
            {pharmacistName}
          </p>
        </div>
        <div 
          className="px-4 py-2 rounded-full font-semibold"
          style={{ 
            backgroundColor: `${palette.primary}10`,
            color: palette.primary,
            ...styles.footerText 
          }}
        >
          Konsultasi →
        </div>
      </div>
    </div>
  );
};
