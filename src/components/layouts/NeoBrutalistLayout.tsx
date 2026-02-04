import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const NeoBrutalistLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.accent, 
        color: palette.text,
        padding: styles.isPortrait ? '5%' : '4%',
        paddingTop: styles.isPortrait ? '8%' : '4%',
        paddingBottom: styles.isPortrait ? '12%' : '4%',
      }}
    >
      {/* Brutal header */}
      <div 
        className="p-3 mb-2 border-3"
        style={{ 
          backgroundColor: palette.primary,
          borderColor: palette.text,
          boxShadow: `4px 4px 0 ${palette.text}`,
          ...styles.headerShape
        }}
      >
        <div className="flex items-center justify-between">
          <span style={styles.headerIcon}>{topic.icon}</span>
          <span 
            className="font-black px-2 py-0.5"
            style={{ backgroundColor: palette.secondary, color: palette.text, ...styles.headerText }}
          >
            ⚠️ {headerLabel}
          </span>
        </div>
        <h1 
          className="font-black mt-1 uppercase tracking-tight"
          style={{ color: palette.background, fontSize: styles.title.fontSize }}
        >
          {topic.title}
        </h1>
      </div>

      {/* Subtitle */}
      <div 
        className="px-3 py-1 mb-2 border-l-4"
        style={{ borderColor: palette.primary }}
      >
        <p className="font-bold" style={styles.subtitle}>{topic.subtitle}</p>
      </div>

      {/* Tips - Brutal boxes - 2 columns */}
      <div className="flex-1 grid grid-cols-2 gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="p-2 border-2 flex flex-col gap-1"
            style={{ 
              backgroundColor: palette.background,
              borderColor: palette.text,
              boxShadow: `2px 2px 0 ${palette.text}`,
              transform: `scale(${styles.shapeScale})`,
              transformOrigin: 'center center'
            }}
          >
            <div 
              className="font-black border-2 flex items-center justify-center self-start"
              style={{ 
                backgroundColor: palette.secondary,
                borderColor: palette.text,
                ...styles.badge
              }}
            >
              {index + 1}
            </div>
            <p className="font-semibold leading-snug" style={styles.tipSm}>{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-2 p-2 border-3 flex items-center justify-between"
        style={{ 
          backgroundColor: palette.text,
          borderColor: palette.text,
          ...styles.footerShape
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="font-black border-2 flex items-center justify-center"
            style={{ 
              backgroundColor: palette.secondary,
              borderColor: palette.background,
              ...styles.footerIcon
            }}
          >
            💊
          </div>
          <div style={{ color: palette.background }}>
            {showProfession && <p className="font-bold" style={{ opacity: 0.8, ...styles.footerText }}>{professionTitle.toUpperCase()}</p>}
            <p className="font-black" style={styles.footerTextLg}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 font-black border-2"
          style={{ 
            backgroundColor: palette.primary,
            borderColor: palette.background,
            color: palette.background,
            ...styles.footerText
          }}
        >
          TRUST ME!
        </div>
      </div>
    </div>
  );
};
