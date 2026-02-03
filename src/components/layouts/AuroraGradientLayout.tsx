import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const AuroraGradientLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${palette.background} 0%, ${palette.accent} 50%, ${palette.secondary}40 100%)`,
        color: palette.text,
        padding: styles.isPortrait ? '6%' : '5%',
        paddingTop: styles.isPortrait ? '10%' : '5%',
        paddingBottom: styles.isPortrait ? '14%' : '5%',
      }}
    >
      {/* Aurora blobs */}
      <div 
        className="absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: palette.primary, transform: `scale(${styles.shapeScale})` }}
      />
      <div 
        className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.secondary, transform: `scale(${styles.shapeScale})` }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2" style={styles.headerShape}>
          <div 
            className="rounded-xl backdrop-blur-md flex items-center justify-center"
            style={{ backgroundColor: `${palette.background}90`, ...styles.headerIcon }}
          >
            {topic.icon}
          </div>
          <div 
            className="px-3 py-1 rounded-full font-semibold backdrop-blur-sm"
            style={{ backgroundColor: `${palette.primary}20`, color: palette.primary, ...styles.headerText }}
          >
            ✨ {headerLabel}
          </div>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-1"
          style={{ color: palette.primary, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p className="opacity-70 mb-3" style={styles.subtitle}>{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-3 rounded-xl backdrop-blur-md"
              style={{ 
                backgroundColor: `${palette.background}70`,
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <div 
                className="rounded font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-3 p-3 rounded-xl backdrop-blur-md flex items-center justify-between"
          style={{ backgroundColor: `${palette.background}80`, ...styles.footerShape }}
        >
          <div className="flex items-center gap-2">
            <div 
              className="rounded-lg flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`, ...styles.footerIcon }}
            >
              💊
            </div>
            <div>
              {showProfession && <p style={{ opacity: 0.5, ...styles.footerText }}>{professionTitle}</p>}
              <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
            </div>
          </div>
          <p style={{ opacity: 0.6, ...styles.footerText }}>Konsultasikan dengan ahli</p>
        </div>
      </div>
    </div>
  );
};
