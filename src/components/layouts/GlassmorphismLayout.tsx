import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const GlassmorphismLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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
          style={{ ...styles.footerIcon }}
        />
      );
    }
    return (
      <div 
        className="rounded-full flex items-center justify-center backdrop-blur-sm"
        style={{ backgroundColor: 'rgba(255,255,255,0.3)', ...styles.footerIcon }}
      >
        👨‍⚕️
      </div>
    );
  };
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        backgroundColor: palette.primary,
        padding: isPortrait ? `${styles.safeAreaTop} 5% ${styles.safeAreaBottom} 5%` : '5%',
      }}
    >
      {/* Floating circles for glass effect */}
      <div 
        className="absolute top-[-50px] right-[-50px] w-40 h-40 rounded-full blur-2xl opacity-60"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-[-30px] left-[-30px] w-32 h-32 rounded-full blur-2xl opacity-50"
        style={{ backgroundColor: palette.secondary }}
      />
      <div 
        className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full blur-xl opacity-40"
        style={{ backgroundColor: palette.accent }}
      />

      {/* Glass container */}
      <div 
        className="relative z-10 flex-1 flex flex-col rounded-2xl p-5 backdrop-blur-xl border"
        style={{ 
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderColor: 'rgba(255,255,255,0.3)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4" style={styles.headerShape}>
          <span style={styles.headerIcon}>{topic.icon}</span>
          <div 
            className="px-3 py-1 rounded-full font-semibold backdrop-blur-sm"
            style={{ 
              backgroundColor: 'rgba(255,255,255,0.25)',
              color: palette.text,
              ...styles.headerText
            }}
          >
            💊 {headerLabel}
          </div>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-1 leading-tight"
          style={{ color: palette.text, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p 
          className="mb-4 opacity-80"
          style={{ color: palette.text, ...styles.subtitle }}
        >
          {topic.subtitle}
        </p>

        {/* Tips */}
        <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 p-3 rounded-xl flex items-start gap-3 backdrop-blur-sm border"
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderColor: 'rgba(255,255,255,0.2)'
              }}
            >
              <div 
                className="rounded-lg font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-4 pt-3 flex items-center justify-between border-t"
          style={{ borderColor: 'rgba(255,255,255,0.2)', ...styles.footerShape }}
        >
          <div className="flex items-center gap-2">
            {renderPharmacyLogo()}
            <div>
              {showProfession && <p style={{ color: palette.text, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
              <p className="font-semibold" style={{ color: palette.text, ...styles.footerTextLg }}>{pharmacistName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
