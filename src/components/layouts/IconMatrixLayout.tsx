import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

const tipIcons = ['💊', '🏥', '⏰', '📋', '✅'];

export const IconMatrixLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background,
        padding: isPortrait ? `${styles.safeAreaTop} 4% ${styles.safeAreaBottom} 4%` : '4%',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3" style={styles.headerShape}>
        <span style={styles.headerIcon}>{topic.icon}</span>
        <span 
          className="px-3 py-1 rounded-full font-semibold"
          style={{ 
            backgroundColor: palette.primary, 
            color: palette.background,
            ...styles.headerText
          }}
        >
          💊 {headerLabel}
        </span>
      </div>

      {/* Title */}
      <h1 
        className="font-bold mb-1 text-center leading-tight"
        style={{ color: palette.text, ...styles.title }}
      >
        {topic.title}
      </h1>
      <p 
        className="mb-4 opacity-80 text-center"
        style={{ color: palette.text, ...styles.subtitle }}
      >
        {topic.subtitle}
      </p>

      {/* Icon Grid */}
      <div className={`flex-1 grid ${isPortrait ? 'grid-cols-2' : 'grid-cols-3'} gap-3`}>
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex flex-col items-center text-center p-3 rounded-xl"
            style={{ 
              backgroundColor: palette.accent,
              border: `2px solid ${palette.primary}20`
            }}
          >
            <div 
              className="rounded-full flex items-center justify-center mb-2"
              style={{ 
                backgroundColor: palette.primary,
                width: '48px',
                height: '48px',
                fontSize: '24px'
              }}
            >
              {tipIcons[index % tipIcons.length]}
            </div>
            <p 
              className="leading-snug font-medium"
              style={{ color: palette.text, ...styles.tipSm }}
            >
              {tip.length > 60 ? tip.substring(0, 57) + '...' : tip}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-4 pt-3 flex items-center justify-center gap-2 border-t"
        style={{ borderColor: palette.accent, ...styles.footerShape }}
      >
        {showPharmacyLogo && (
          pharmacyLogo ? (
            <img src={pharmacyLogo} alt="Logo" className="rounded-full object-cover" style={styles.footerIcon} />
          ) : (
            <div className="rounded-full flex items-center justify-center" style={{ backgroundColor: palette.accent, ...styles.footerIcon }}>👨‍⚕️</div>
          )
        )}
        <div className="text-center">
          <p className="font-semibold" style={{ color: palette.text, ...styles.footerTextLg }}>{pharmacistName}</p>
          {showProfession && <p style={{ color: palette.text, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
        </div>
      </div>
    </div>
  );
};
