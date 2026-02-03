import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ClaymorphismLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  const clayStyle = {
    borderRadius: '24px',
    background: palette.accent,
    boxShadow: `8px 8px 16px ${palette.primary}20, -8px -8px 16px #ffffff80, inset 2px 2px 4px #ffffff60, inset -2px -2px 4px ${palette.primary}15`,
  };

  const buttonClayStyle = {
    borderRadius: '16px',
    background: palette.primary,
    boxShadow: `4px 4px 8px ${palette.primary}40, -2px -2px 6px #ffffff40, inset 1px 1px 2px #ffffff30`,
  };

  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background,
        padding: isPortrait ? `${styles.safeAreaTop} 5% ${styles.safeAreaBottom} 5%` : '5%',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4" style={styles.headerShape}>
        <div 
          className="px-4 py-2 font-bold"
          style={{ ...buttonClayStyle, color: palette.background, ...styles.headerText }}
        >
          💊 {headerLabel}
        </div>
        <div 
          className="flex items-center justify-center"
          style={{ ...clayStyle, ...styles.headerIcon }}
        >
          {topic.icon}
        </div>
      </div>

      {/* Title Card */}
      <div 
        className="p-4 mb-4"
        style={clayStyle}
      >
        <h1 
          className="font-bold mb-1 leading-tight"
          style={{ color: palette.primary, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p className="opacity-70" style={{ color: palette.text, ...styles.subtitle }}>
          {topic.subtitle}
        </p>
      </div>

      {/* Tips */}
      <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-4' : 'gap-3'}`}>
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 p-3 flex items-start gap-3"
            style={{
              ...clayStyle,
              borderRadius: '18px',
            }}
          >
            <div 
              className="flex-shrink-0 flex items-center justify-center font-bold"
              style={{ 
                ...buttonClayStyle, 
                color: palette.background,
                borderRadius: '12px',
                ...styles.badgeLg
              }}
            >
              {index + 1}
            </div>
            <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>
              {tip}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-4 p-3 flex items-center justify-between"
        style={{ ...clayStyle, ...styles.footerShape }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="flex items-center justify-center"
            style={{ ...buttonClayStyle, borderRadius: '14px', ...styles.footerIcon }}
          >
            👨‍⚕️
          </div>
          <div>
            {showProfession && <p style={{ color: palette.text, opacity: 0.6, ...styles.footerText }}>{professionTitle}</p>}
            <p className="font-bold" style={{ color: palette.primary, ...styles.footerTextLg }}>{pharmacistName}</p>
          </div>
        </div>
        <p style={{ color: palette.text, opacity: 0.5, ...styles.footerText }}>Konsultasikan dengan ahli</p>
      </div>
    </div>
  );
};
