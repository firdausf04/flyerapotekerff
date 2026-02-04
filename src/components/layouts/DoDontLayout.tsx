import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const DoDontLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed', secondColumnTitle = 'HINDARI', secondColumnSubtitle }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  const halfTips = Math.ceil(topic.tips.length / 2);
  const doTips = topic.tips.slice(0, halfTips);
  const dontTips = topic.tips.slice(halfTips);
  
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

      {/* Two column split */}
      <div className={`flex-1 grid ${isPortrait ? 'grid-cols-1 gap-3' : 'grid-cols-2 gap-4'}`}>
        {/* DO Column */}
        <div 
          className="rounded-xl p-3 flex flex-col"
          style={{ backgroundColor: '#22c55e20', border: '2px solid #22c55e' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">✅</span>
            <h3 className="font-bold text-lg" style={{ color: '#22c55e' }}>LAKUKAN</h3>
          </div>
          <div className={`flex flex-col ${isPortrait ? 'gap-2' : 'gap-2'}`}>
            {doTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-green-500 flex-shrink-0">●</span>
                <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* DON'T Column */}
        <div 
          className="rounded-xl p-3 flex flex-col"
          style={{ backgroundColor: '#ef444420', border: '2px solid #ef4444' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">❌</span>
            <h3 className="font-bold text-lg" style={{ color: '#ef4444' }}>{secondColumnTitle}</h3>
          </div>
          <div className={`flex flex-col ${isPortrait ? 'gap-2' : 'gap-2'}`}>
            {dontTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-red-500 flex-shrink-0">●</span>
                <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-3 flex items-center justify-between border-t"
        style={{ borderColor: palette.accent, ...styles.footerShape }}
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
      </div>
    </div>
  );
};
