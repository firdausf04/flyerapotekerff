import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ComicPopLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        backgroundImage: `radial-gradient(${palette.accent} 1px, transparent 1px)`,
        backgroundSize: '8px 8px',
        padding: styles.isPortrait ? '5%' : '4%',
        paddingTop: styles.isPortrait ? '8%' : '4%',
        paddingBottom: styles.isPortrait ? '12%' : '4%',
      }}
    >
      {/* Comic header */}
      <div className="flex items-start gap-3 mb-2" style={styles.headerShape}>
        <div 
          className="rounded-full border-3 flex-shrink-0 flex items-center justify-center"
          style={{ 
            backgroundColor: palette.accent,
            borderColor: palette.text,
            ...styles.headerIcon
          }}
        >
          {topic.icon}
        </div>
        
        <div 
          className="flex-1 p-3 rounded-xl relative border-2"
          style={{ 
            backgroundColor: palette.background,
            border: `2px solid ${palette.text}`
          }}
        >
          <h1 
            className="font-black leading-tight"
            style={{ color: palette.primary, fontSize: styles.title.fontSize }}
          >
            {topic.title}
          </h1>
          <p className="opacity-70" style={styles.subtitle}>{topic.subtitle}</p>
        </div>
      </div>

      {/* Tips list */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 p-3 border-2 flex items-start gap-2"
            style={{ 
              backgroundColor: index % 2 === 0 ? palette.accent : palette.background,
              borderColor: palette.text,
              transform: `scale(${styles.shapeScale})`,
              transformOrigin: 'center center'
            }}
          >
            <div 
              className="font-black flex-shrink-0"
              style={{ color: palette.primary, fontSize: styles.title.fontSize }}
            >
              #{index + 1}
            </div>
            <p className="font-semibold leading-snug" style={styles.tip}>{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-2 p-2 border-2 flex items-center justify-between"
        style={{ 
          backgroundColor: palette.primary,
          borderColor: palette.text,
          ...styles.footerShape
        }}
      >
        <div className="flex items-center gap-2">
          <span style={styles.footerIcon}>💊</span>
          <div>
            {showProfession && <p style={{ color: palette.background, opacity: 0.8, ...styles.footerText }}>{professionTitle}</p>}
            <p className="font-black" style={{ color: palette.background, ...styles.footerTextLg }}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded font-black"
          style={{ backgroundColor: palette.secondary, color: palette.text, ...styles.footerTextLg }}
        >
          POW!
        </div>
      </div>
    </div>
  );
};
