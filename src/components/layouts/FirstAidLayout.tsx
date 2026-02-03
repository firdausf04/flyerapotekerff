import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const FirstAidLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        padding: isPortrait ? `${styles.safeAreaTop} 4% ${styles.safeAreaBottom} 4%` : '4%',
      }}
    >
      {/* First Aid Kit Visual - Compact */}
      <div className="relative mb-3" style={styles.headerShape}>
        {/* Kit body */}
        <div 
          className="rounded-t-2xl rounded-b-lg p-3 relative"
          style={{ backgroundColor: palette.primary }}
        >
          {/* Handle */}
          <div 
            className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-4 rounded-full border-3"
            style={{ borderColor: palette.text, backgroundColor: palette.primary }}
          />
          
          {/* Cross symbol */}
          <div className="flex items-center justify-center py-1">
            <div 
              className="rounded-lg relative"
              style={{ backgroundColor: palette.background, ...styles.headerIcon }}
            >
              <div 
                className="absolute rounded"
                style={{ 
                  backgroundColor: palette.primary,
                  width: '60%',
                  height: '20%',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              />
              <div 
                className="absolute rounded"
                style={{ 
                  backgroundColor: palette.primary,
                  width: '20%',
                  height: '60%',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              />
            </div>
          </div>

          {/* Icon */}
          <div className="absolute top-2 right-3" style={styles.headerIcon}>{topic.icon}</div>
        </div>

        {/* Kit label */}
        <div 
          className="p-2 rounded-b-lg"
          style={{ backgroundColor: palette.accent }}
        >
          <h1 
            className="font-bold text-center"
            style={{ color: palette.primary, ...styles.title }}
          >
            {topic.title}
          </h1>
          <p className="text-center opacity-70" style={styles.subtitle}>{topic.subtitle}</p>
        </div>
      </div>

      {/* Medical items / Tips */}
      <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 flex items-start gap-3 p-3 rounded-lg"
            style={{ backgroundColor: palette.accent }}
          >
            <div 
              className="rounded flex-shrink-0 relative"
              style={{ 
                backgroundColor: palette.primary,
                width: styles.badge.width,
                height: styles.badge.height
              }}
            >
              <div 
                className="absolute rounded"
                style={{ 
                  backgroundColor: palette.background,
                  width: '16px',
                  height: '4px',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              />
              <div 
                className="absolute rounded"
                style={{ 
                  backgroundColor: palette.background,
                  width: '4px',
                  height: '16px',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              />
            </div>
            <p className="leading-snug" style={styles.tip}>{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-3 p-3 rounded-lg flex items-center justify-between"
        style={{ 
          backgroundColor: palette.primary,
          color: palette.background,
          ...styles.footerShape
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="rounded flex items-center justify-center"
            style={{ backgroundColor: `${palette.background}20`, ...styles.footerIcon }}
          >
            💊
          </div>
          <div>
            {showProfession && <p style={{ opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
            <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded font-bold"
          style={{ backgroundColor: palette.secondary, color: palette.text, ...styles.footerText }}
        >
          P3K TIPS
        </div>
      </div>
    </div>
  );
};
