import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ComparisonCardLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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

      {/* Comparison Table */}
      <div 
        className="flex-1 rounded-xl overflow-hidden"
        style={{ border: `2px solid ${palette.primary}` }}
      >
        {/* Table Header */}
        <div 
          className="grid grid-cols-2 p-3"
          style={{ backgroundColor: palette.primary }}
        >
          <div className="text-center font-bold" style={{ color: palette.background, ...styles.subtitle }}>
            Aspek
          </div>
          <div className="text-center font-bold" style={{ color: palette.background, ...styles.subtitle }}>
            Keterangan
          </div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="grid grid-cols-2 p-3 border-b"
              style={{ 
                backgroundColor: index % 2 === 0 ? palette.accent : palette.background,
                borderColor: palette.primary + '30'
              }}
            >
              <div className="flex items-center gap-2">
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
                <span style={{ color: palette.primary, fontWeight: 600, ...styles.tipSm }}>
                  Poin {index + 1}
                </span>
              </div>
              <div style={{ color: palette.text, ...styles.tipSm }}>
                {tip.length > 50 ? tip.substring(0, 47) + '...' : tip}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-2 flex items-center justify-between"
        style={{ ...styles.footerShape }}
      >
        <div className="flex items-center gap-2">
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
        <span style={{ color: palette.primary, fontSize: '1.5em' }}>📊</span>
      </div>
    </div>
  );
};
