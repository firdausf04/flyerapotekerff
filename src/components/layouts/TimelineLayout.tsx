import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const TimelineLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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
      <div className="flex items-center gap-2 mb-2" style={styles.headerShape}>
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
        className="font-bold mb-1 leading-tight"
        style={{ color: palette.text, ...styles.title }}
      >
        {topic.title}
      </h1>
      <p 
        className="mb-3 opacity-80"
        style={{ color: palette.text, ...styles.subtitle }}
      >
        {topic.subtitle}
      </p>

      {/* Timeline */}
      <div className="flex-1 relative pl-6">
        {/* Timeline line */}
        <div 
          className="absolute left-3 top-0 bottom-0 w-0.5"
          style={{ backgroundColor: palette.primary }}
        />
        
        <div className={`flex flex-col ${isPortrait ? 'gap-4' : 'gap-3'}`}>
          {topic.tips.map((tip, index) => (
            <div key={index} className="relative flex items-start gap-3">
              {/* Timeline dot */}
              <div 
                className="absolute -left-3 rounded-full flex items-center justify-center font-bold z-10"
                style={{ 
                  backgroundColor: palette.primary,
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              
              {/* Content card */}
              <div 
                className="flex-1 ml-4 p-3 rounded-lg"
                style={{ 
                  backgroundColor: palette.accent,
                  borderLeft: `3px solid ${palette.primary}`
                }}
              >
                <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>
                  {tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-2 flex items-center gap-2"
        style={{ ...styles.footerShape }}
      >
        {showPharmacyLogo && (
          pharmacyLogo ? (
            <img src={pharmacyLogo} alt="Logo" className="rounded-full object-cover" style={styles.footerIcon} />
          ) : (
            <div className="rounded-full flex items-center justify-center" style={{ backgroundColor: palette.accent, ...styles.footerIcon }}>👨‍⚕️</div>
          )
        )}
        <div>
          {showProfession && <p style={{ color: palette.text, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
          <p className="font-semibold" style={{ color: palette.text, ...styles.footerTextLg }}>{pharmacistName}</p>
        </div>
      </div>
    </div>
  );
};
