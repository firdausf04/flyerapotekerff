import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

/**
 * Helper function untuk menambahkan opasitas ke kode warna Hex secara aman.
 */
const addAlpha = (color: string, opacity: number) => {
  if (/^#([A-Fa-f0-9]{6})$/.test(color)) {
    const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
    return `${color}${alpha}`;
  }
  return color;
};

export const AbstractShapeLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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
    return null;
  };
  
  return (
    <div 
      className="w-full h-full relative overflow-hidden flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        padding: styles.isPortrait ? '6%' : '5%',
        paddingTop: styles.isPortrait ? '10%' : '5%',
        paddingBottom: styles.isPortrait ? '14%' : '5%',
      }}
    >
      {/* Abstract shapes */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        viewBox="0 0 400 400" 
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ transform: `scale(${styles.shapeScale})` }}
      >
        <ellipse cx="350" cy="50" rx="120" ry="80" fill={palette.accent} opacity="0.6" />
        <ellipse cx="50" cy="350" rx="100" ry="60" fill={palette.secondary} opacity="0.3" />
      </svg>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-2" style={styles.headerShape}>
          <div 
            className="rounded-full shadow-lg flex items-center justify-center flex-shrink-0"
            style={{ 
              backgroundColor: palette.background, 
              border: `2px solid ${palette.primary}`,
              ...styles.headerIcon
            }}
          >
            {topic.icon}
          </div>
          
          <div 
            className="px-3 py-1 rounded-full font-semibold"
            style={{ 
              backgroundColor: palette.primary, 
              color: palette.background,
              ...styles.headerText
            }}
          >
            {headerLabel}
          </div>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-1 leading-tight"
          style={{ color: palette.primary, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p className="opacity-70 mb-4" style={styles.subtitle}>{topic.subtitle}</p>

        {/* Tips Section */}
        <div className="flex-1 flex flex-col gap-3">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3 rounded-xl backdrop-blur-sm transition-colors"
              style={{ 
                backgroundColor: addAlpha(palette.accent, 0.5),
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <div 
                className="rounded font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="font-medium leading-snug" style={styles.tipSm}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4" style={styles.footerShape}>
          <div 
            className="p-3 rounded-xl flex items-center justify-between shadow-sm"
            style={{ backgroundColor: palette.accent }}
          >
            <div className="flex items-center gap-2">
              {renderPharmacyLogo()}
              <div>
                {showProfession && <p style={{ textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.6, ...styles.footerText }}>{professionTitle}</p>}
                <p className="font-bold leading-none" style={styles.footerTextLg}>{pharmacistName}</p>
              </div>
            </div>
            <p style={{ opacity: 0.7, fontStyle: 'italic', ...styles.footerText }}>Konsultasikan dengan ahli ✨</p>
          </div>
        </div>

      </div>
    </div>
  );
};
