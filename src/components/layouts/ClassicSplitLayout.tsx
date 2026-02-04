import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ClassicSplitLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  const halfIndex = Math.ceil(topic.tips.length / 2);
  const leftTips = topic.tips.slice(0, halfIndex);
  const rightTips = topic.tips.slice(halfIndex);
  
  const renderPharmacyLogo = () => {
    if (!showPharmacyLogo) return null;
    if (pharmacyLogo) {
      return (
        <img 
          src={pharmacyLogo} 
          alt="Logo Apotek" 
          className="rounded-full object-cover"
          style={{ ...styles.footerIcon }}
        />
      );
    }
    return (
      <div 
        className="rounded-full flex items-center justify-center"
        style={{ backgroundColor: palette.primary, color: palette.background, ...styles.footerIcon }}
      >
        💊
      </div>
    );
  };
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        padding: styles.isPortrait ? '6%' : '5%',
        paddingTop: styles.isPortrait ? '10%' : '5%',
        paddingBottom: styles.isPortrait ? '14%' : '5%',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3" style={styles.headerShape}>
        <div className="flex items-center gap-2">
          <span style={styles.headerIcon}>{topic.icon}</span>
          <div 
            className="px-3 py-1 rounded font-semibold border-2"
            style={{ 
              borderColor: palette.primary, 
              color: palette.primary,
              ...styles.headerText
            }}
          >
            {headerLabel}
          </div>
        </div>
      </div>

      {/* Title Section */}
      <div className="mb-3 pb-2 border-b-2" style={{ borderColor: palette.accent }}>
        <h1 
          className="font-bold leading-tight"
          style={{ color: palette.primary, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p className="opacity-70 mt-1" style={styles.subtitle}>{topic.subtitle}</p>
      </div>

      {/* Two Column Tips */}
      <div className="flex-1 grid grid-cols-2 gap-3">
        {/* Left Column */}
        <div 
          className="rounded-lg p-3 flex flex-col gap-2"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          {leftTips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-2"
              style={{ transform: `scale(${styles.shapeScale})`, transformOrigin: 'top left' }}
            >
              <div 
                className="rounded-full font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.background, 
                  color: palette.primary,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug" style={styles.tipSm}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div 
          className="rounded-lg p-3 flex flex-col gap-2"
          style={{ backgroundColor: palette.accent }}
        >
          {rightTips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-2"
              style={{ transform: `scale(${styles.shapeScale})`, transformOrigin: 'top left' }}
            >
              <div 
                className="rounded-full font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {halfIndex + index + 1}
              </div>
              <p className="leading-snug" style={styles.tipSm}>{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-2 border-t-2 flex items-center justify-between"
        style={{ borderColor: palette.accent, ...styles.footerShape }}
      >
        <div className="flex items-center gap-2">
          {renderPharmacyLogo()}
          <div>
            {showProfession && <p style={{ opacity: 0.6, ...styles.footerText }}>{professionTitle}</p>}
            <p className="font-bold" style={{ color: palette.primary, ...styles.footerTextLg }}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-3 py-1 rounded font-semibold border-2"
          style={{ borderColor: palette.primary, color: palette.primary, ...styles.footerText }}
        >
          Konsultasi
        </div>
      </div>
    </div>
  );
};
