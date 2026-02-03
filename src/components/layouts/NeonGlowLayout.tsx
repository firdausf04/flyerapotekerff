import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const NeonGlowLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        backgroundColor: '#0A0A0F', 
        color: '#FFFFFF',
        padding: styles.isPortrait ? '6%' : '5%',
        paddingTop: styles.isPortrait ? '10%' : '5%',
        paddingBottom: styles.isPortrait ? '14%' : '5%',
      }}
    >
      {/* Glow effects */}
      <div 
        className="absolute top-5 right-5 w-28 h-28 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.primary, transform: `scale(${styles.shapeScale})` }}
      />
      <div 
        className="absolute bottom-10 left-5 w-24 h-24 rounded-full blur-2xl opacity-20"
        style={{ backgroundColor: palette.secondary, transform: `scale(${styles.shapeScale})` }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-2" style={styles.headerShape}>
          <div 
            className="px-3 py-1 rounded-full font-bold border"
            style={{ 
              borderColor: palette.primary,
              color: palette.primary,
              boxShadow: `0 0 15px ${palette.primary}40`,
              ...styles.headerText
            }}
          >
            ⚡ {headerLabel}
          </div>
          <div 
            style={{ filter: `drop-shadow(0 0 8px ${palette.secondary})`, ...styles.headerIcon }}
          >
            {topic.icon}
          </div>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-1"
          style={{ 
            color: palette.primary,
            textShadow: `0 0 20px ${palette.primary}60`,
            ...styles.title
          }}
        >
          {topic.title}
        </h1>
        <p className="opacity-60 mb-3" style={styles.subtitle}>{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-3 rounded-lg border"
              style={{ 
                borderColor: `${palette.primary}30`,
                backgroundColor: `${palette.primary}08`,
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <div 
                className="rounded font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary,
                  color: '#0A0A0F',
                  boxShadow: `0 0 10px ${palette.primary}80`,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug opacity-90" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-3 p-3 rounded-lg border flex items-center justify-between"
          style={{ borderColor: `${palette.secondary}40`, ...styles.footerShape }}
        >
          <div>
            {showProfession && <p style={{ opacity: 0.4, ...styles.footerText }}>{professionTitle.toUpperCase()}</p>}
            <p 
              className="font-bold"
              style={{ color: palette.secondary, textShadow: `0 0 8px ${palette.secondary}60`, ...styles.footerTextLg }}
            >
              {pharmacistName}
            </p>
          </div>
          <div 
            className="px-3 py-1 rounded-full font-bold"
            style={{ 
              backgroundColor: palette.secondary,
              color: '#0A0A0F',
              boxShadow: `0 0 15px ${palette.secondary}60`,
              ...styles.footerText
            }}
          >
            💊 TRUSTED
          </div>
        </div>
      </div>
    </div>
  );
};
