import { LayoutProps, getLayoutStyles, getContrastColor } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ModernGridLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  const renderPharmacyLogo = () => {
    if (!showPharmacyLogo) return null;
    if (pharmacyLogo) {
      return (
        <img 
          src={pharmacyLogo} 
          alt="Logo Apotek" 
          className="rounded-2xl object-cover border-2"
          style={{ 
            ...styles.footerIcon,
            borderColor: `${palette.primary}30`
          }}
        />
      );
    }
    return (
      <div 
        className="rounded-2xl flex items-center justify-center"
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
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        background: `linear-gradient(180deg, ${palette.background} 0%, ${palette.accent}40 100%)`,
        color: palette.text,
        padding: isPortrait ? '5% 6%' : '5%',
        paddingTop: isPortrait ? '8%' : '5%',
        paddingBottom: isPortrait ? '12%' : '5%',
      }}
    >
      {/* Decorative blurred shapes */}
      <div 
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-20 -left-10 w-32 h-32 rounded-full blur-2xl opacity-20"
        style={{ backgroundColor: palette.secondary }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-4" style={styles.headerShape}>
        <div 
          className="px-4 py-2 rounded-2xl font-bold inline-flex items-center gap-2 backdrop-blur-sm"
          style={{ 
            background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
            color: getContrastColor(palette.primary),
            boxShadow: `0 8px 32px ${palette.primary}40`,
            ...styles.headerText
          }}
        >
          <span className="text-lg">💊</span> {headerLabel}
        </div>
        <div 
          className="rounded-2xl flex items-center justify-center backdrop-blur-sm"
          style={{ 
            backgroundColor: `${palette.accent}80`,
            ...styles.headerIcon 
          }}
        >
          {topic.icon}
        </div>
      </div>

      {/* Main Title with accent line */}
      <div className="relative z-10 mb-4">
        <div 
          className="w-12 h-1.5 rounded-full mb-3"
          style={{ background: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary})` }}
        />
        <h1 
          className="font-extrabold leading-tight tracking-tight"
          style={{ color: palette.primary, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p className="opacity-70 mt-1 font-medium" style={styles.subtitle}>{topic.subtitle}</p>
      </div>

      {/* Tips Grid - Modern Cards */}
      <div className="relative z-10 flex-1 flex flex-col gap-3">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 p-4 rounded-3xl flex items-center gap-4 backdrop-blur-sm border"
            style={{ 
              backgroundColor: `${palette.background}95`,
              borderColor: `${palette.primary}15`,
              boxShadow: `0 4px 24px ${palette.primary}10`,
              transform: `scale(${styles.shapeScale})`,
              transformOrigin: 'center center'
            }}
          >
            <div 
              className="rounded-2xl font-black flex-shrink-0 flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                color: getContrastColor(palette.primary),
                boxShadow: `0 4px 16px ${palette.primary}40`,
                ...styles.badge
              }}
            >
              {index + 1}
            </div>
            <p className="leading-relaxed font-medium" style={styles.tip}>{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer - Glassmorphism style */}
      <div 
        className="relative z-10 mt-4 p-4 rounded-3xl flex items-center justify-between backdrop-blur-md border"
        style={{ 
          backgroundColor: `${palette.background}80`,
          borderColor: `${palette.primary}20`,
          ...styles.footerShape 
        }}
      >
        <div className="flex items-center gap-3">
          {renderPharmacyLogo()}
          <div>
            {showProfession && (
              <p className="font-medium opacity-60" style={styles.footerText}>
                {professionTitle}
              </p>
            )}
            <p className="font-bold" style={{ color: palette.primary, ...styles.footerTextLg }}>
              {pharmacistName}
            </p>
          </div>
        </div>
        <div 
          className="px-4 py-2 rounded-2xl font-semibold"
          style={{ 
            backgroundColor: palette.accent,
            color: palette.primary,
            ...styles.footerText 
          }}
        >
          Konsultasi ✨
        </div>
      </div>
    </div>
  );
};
