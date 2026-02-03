import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const MinimalistLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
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
        className="rounded flex items-center justify-center"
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
      {/* Header with Icon */}
      <div className="flex items-center gap-3 mb-3" style={styles.headerShape}>
        <div 
          className="rounded-full flex items-center justify-center"
          style={{ backgroundColor: palette.accent, ...styles.headerIcon }}
        >
          {topic.icon}
        </div>
        <div>
          <h1 
            className="font-bold tracking-tight"
            style={{ color: palette.primary, ...styles.title }}
          >
            {topic.title}
          </h1>
          <p className="opacity-60" style={styles.subtitle}>{topic.subtitle}</p>
        </div>
      </div>

      {/* Divider */}
      <div 
        className="w-full h-0.5 rounded-full mb-3"
        style={{ backgroundColor: palette.accent }}
      />

      {/* Tips - Simple list */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 flex items-start gap-3"
            style={{ transform: `scale(${styles.shapeScale})`, transformOrigin: 'left center' }}
          >
            <span 
              className="font-bold flex-shrink-0 w-6"
              style={{ color: palette.primary, ...styles.subtitle }}
            >
              0{index + 1}
            </span>
            <p className="leading-snug" style={styles.tip}>{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-3 pt-2 border-t flex items-center gap-2" style={{ borderColor: palette.accent, ...styles.footerShape }}>
        {renderPharmacyLogo()}
        <div>
          {showProfession && <p style={{ opacity: 0.4, marginBottom: '0.125rem', ...styles.footerText }}>Informasi dari {professionTitle}</p>}
          <p 
            className="font-semibold"
            style={{ color: palette.primary, ...styles.footerTextLg }}
          >
            {pharmacistName}
          </p>
        </div>
      </div>
    </div>
  );
};
