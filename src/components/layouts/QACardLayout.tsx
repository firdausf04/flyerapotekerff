import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const QACardLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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

      {/* Main Question */}
      <div 
        className="rounded-xl p-4 mb-4"
        style={{ 
          backgroundColor: palette.primary,
          color: palette.background
        }}
      >
        <div className="flex items-start gap-3">
          <span className="text-3xl">❓</span>
          <div>
            <h1 
              className="font-bold leading-tight"
              style={{ ...styles.title }}
            >
              {topic.title}
            </h1>
            <p className="mt-1 opacity-90" style={styles.subtitle}>
              {topic.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Answer Section */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">💬</span>
          <h2 className="font-bold" style={{ color: palette.primary, ...styles.subtitle }}>Jawaban {showProfession ? professionTitle : 'Ahli'}:</h2>
        </div>
        
        <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg"
              style={{ backgroundColor: palette.accent }}
            >
              <span 
                className="rounded-full flex-shrink-0 flex items-center justify-center font-bold"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </span>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-3 flex items-center gap-3 border-t"
        style={{ borderColor: palette.accent, ...styles.footerShape }}
      >
        {showPharmacyLogo && (
          pharmacyLogo ? (
            <img src={pharmacyLogo} alt="Logo" className="rounded-full object-cover" style={styles.footerIcon} />
          ) : (
            <div className="rounded-full flex items-center justify-center" style={{ backgroundColor: palette.primary, ...styles.footerIcon }}>👨‍⚕️</div>
          )
        )}
        <div>
          <p className="font-semibold" style={{ color: palette.text, ...styles.footerTextLg }}>{pharmacistName}</p>
          {showProfession && <p style={{ color: palette.text, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
        </div>
      </div>
    </div>
  );
};
