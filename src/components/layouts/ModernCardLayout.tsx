import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ModernCardLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.accent, 
        color: palette.text,
        padding: styles.isPortrait ? '6% 5%' : '4%',
        paddingTop: styles.isPortrait ? '10%' : '4%',
        paddingBottom: styles.isPortrait ? '14%' : '4%',
      }}
    >
      {/* Main Card */}
      <div 
        className="flex-1 rounded-xl p-4 flex flex-col shadow-lg"
        style={{ backgroundColor: palette.background }}
      >
        {/* Icon & Title */}
        <div className="flex items-center gap-3 mb-2" style={styles.headerShape}>
          <div 
            className="rounded-xl flex items-center justify-center"
            style={{ backgroundColor: palette.accent, ...styles.headerIcon }}
          >
            {topic.icon}
          </div>
          <div>
            <h1 
              className="font-bold"
              style={{ color: palette.primary, fontSize: styles.title.fontSize }}
            >
              {topic.title}
            </h1>
            <p className="opacity-70" style={styles.subtitle}>{topic.subtitle}</p>
          </div>
        </div>

        {/* Tips */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-2 p-2 rounded-lg"
              style={{ 
                backgroundColor: palette.accent + '40',
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <span 
                className="rounded-full font-bold flex-shrink-0 mt-0.5 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  width: styles.badge.width,
                  height: styles.badge.height,
                  fontSize: styles.tipXs.fontSize
                }}
              >
                ✓
              </span>
              <p className="leading-snug" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between" style={styles.footerShape}>
        <div className="flex items-center gap-2">
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              backgroundColor: palette.primary, 
              color: palette.background,
              ...styles.footerIcon
            }}
          >
            💊
          </div>
          <div>
            <p style={{ opacity: 0.6, ...styles.footerText }}>Informasi dari</p>
            <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-3 py-1 rounded-full font-semibold"
          style={{ backgroundColor: palette.primary, color: palette.background, ...styles.footerText }}
        >
          {showProfession ? professionTitle : 'Farmasi'}
        </div>
      </div>
    </div>
  );
};
