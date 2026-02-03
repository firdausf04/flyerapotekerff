import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ProblemSolutionLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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

      {/* Problem Section */}
      <div 
        className="rounded-xl p-4 mb-3"
        style={{ 
          backgroundColor: '#fef2f220',
          border: '2px solid #fca5a5'
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">⚠️</span>
          <h2 className="font-bold" style={{ color: '#dc2626', ...styles.title }}>MASALAH</h2>
        </div>
        <h3 
          className="font-semibold mb-2"
          style={{ color: palette.text, ...styles.subtitle }}
        >
          {topic.title}
        </h3>
        <p style={{ color: palette.text, opacity: 0.8, ...styles.tipSm }}>
          {topic.subtitle}
        </p>
      </div>

      {/* Arrow */}
      <div className="flex justify-center my-1">
        <span className="text-3xl" style={{ color: palette.primary }}>⬇️</span>
      </div>

      {/* Solution Section */}
      <div 
        className="flex-1 rounded-xl p-4"
        style={{ 
          backgroundColor: '#dcfce720',
          border: '2px solid #86efac'
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">💡</span>
          <h2 className="font-bold" style={{ color: '#16a34a', ...styles.subtitle }}>SOLUSI</h2>
        </div>
        <div className={`flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex items-start gap-2">
              <span 
                className="rounded-full flex-shrink-0 flex items-center justify-center font-bold"
                style={{ 
                  backgroundColor: '#16a34a', 
                  color: '#ffffff',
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
